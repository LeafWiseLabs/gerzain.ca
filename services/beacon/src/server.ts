import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import {
  MemoryStore,
  WindowLimiter,
  dayKey,
  optedOut,
  parseHit,
  type CounterStore,
} from "./beacon.js";
import { FirestoreStore } from "./store.js";

// Routes:
//   POST /api/beacon  → 204 always when accepted (also when opted out), 400 on bad body
//   GET  /healthz     → 200
// Never logs bodies, headers or addresses. Cloud Run's own request log is excluded
// at deploy time (see deploy.sh).

const PORT = Number(process.env["PORT"] ?? 8080);
const MAX_BODY_BYTES = 1024;
const ALLOWED_ORIGIN = process.env["ALLOWED_ORIGIN"]; // e.g. https://gerzain.ca; unset = same origin only
const STORE: CounterStore =
  process.env["BEACON_STORE"] === "memory" ? new MemoryStore() : new FirestoreStore();
const limiter = new WindowLimiter(Number(process.env["MAX_PER_SECOND"] ?? 50));

export function createApp(store: CounterStore = STORE) {
  return createServer(async (req, res) => {
    const url = req.url ?? "/";
    if (ALLOWED_ORIGIN && req.headers.origin === ALLOWED_ORIGIN) {
      res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
      res.setHeader("Access-Control-Allow-Methods", "POST");
      res.setHeader("Access-Control-Allow-Headers", "content-type");
      res.setHeader("Vary", "Origin");
    }
    if (req.method === "OPTIONS") return end(res, 204);
    if (req.method === "GET" && url === "/healthz") return end(res, 200, "ok");
    if (url !== "/api/beacon") return end(res, 404);
    if (req.method !== "POST") return end(res, 405);
    if (optedOut(req.headers)) return end(res, 204);
    if (!limiter.allow()) return end(res, 429);

    const raw = await readBody(req, MAX_BODY_BYTES);
    if (raw === null) {
      end(res, 413);
      req.destroy();
      return;
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return end(res, 400);
    }
    const result = parseHit(parsed);
    if (!result.ok) return end(res, 400);
    try {
      await store.increment(dayKey(), result.hit);
    } catch {
      // A failed count is not worth an error to the visitor; nothing is retried.
      return end(res, 204);
    }
    return end(res, 204);
  });
}

function end(res: ServerResponse, status: number, body?: string): void {
  res.statusCode = status;
  res.setHeader("Cache-Control", "no-store");
  res.end(body);
}

function readBody(req: IncomingMessage, limit: number): Promise<string | null> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > limit) {
        req.pause();
        resolve(null);
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", () => resolve(null));
  });
}

if (process.env["NODE_ENV"] !== "test") {
  createApp().listen(PORT, () => {
    console.log(`beacon listening on ${PORT}`);
  });
}

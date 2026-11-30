// Pure logic of the analytics beacon. No I/O here, so it is fully unit-tested.
//
// Privacy rules enforced in code (ADR-001, same pattern as the anonymous learning platform):
// - closed vocabulary of events; anything else is rejected with no write;
// - any unexpected field in the body is rejected with no write (an email, an IP,
//   a user agent or a location can never sneak in "for later");
// - Do Not Track and Global Privacy Control are honoured: the request is accepted
//   and nothing is counted;
// - one document per UTC day, counters only; no identifier of any kind.

export const EVENTS = ["pageview", "cta_click", "demo_open", "agent_open"] as const;
export type EventName = (typeof EVENTS)[number];

export const LANGS = ["en", "es", "fr"] as const;
export type Lang = (typeof LANGS)[number];

export type Hit = { event: EventName; lang: Lang; path: string };

export type ParseResult =
  | { ok: true; hit: Hit }
  | { ok: false; reason: string };

const ALLOWED_KEYS = new Set(["event", "lang", "path"]);
const PATH_RE = /^\/[A-Za-z0-9/_-]{0,199}$/;

export function parseHit(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, reason: "body must be an object" };
  }
  const body = input as Record<string, unknown>;
  for (const key of Object.keys(body)) {
    if (!ALLOWED_KEYS.has(key)) return { ok: false, reason: `unexpected field: ${key}` };
  }
  const { event, lang, path } = body;
  if (typeof event !== "string" || !(EVENTS as readonly string[]).includes(event)) {
    return { ok: false, reason: "unknown event" };
  }
  if (typeof lang !== "string" || !(LANGS as readonly string[]).includes(lang)) {
    return { ok: false, reason: "unknown lang" };
  }
  if (typeof path !== "string" || !PATH_RE.test(path)) {
    return { ok: false, reason: "invalid path" };
  }
  return {
    ok: true,
    hit: { event: event as EventName, lang: lang as Lang, path: normalizePath(path) },
  };
}

// Collapse duplicate slashes and force a trailing slash so /en and /en/ count together.
export function normalizePath(path: string): string {
  const collapsed = path.replace(/\/{2,}/g, "/");
  return collapsed.endsWith("/") ? collapsed : `${collapsed}/`;
}

// "DNT: 1" and "Sec-GPC: 1" both mean: do not count me.
export function optedOut(headers: Record<string, string | string[] | undefined>): boolean {
  const dnt = first(headers["dnt"]);
  const gpc = first(headers["sec-gpc"]);
  return dnt === "1" || gpc === "1";
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function dayKey(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

// Global limiter per instance: a fixed window of one second. It protects the
// Firestore write budget, not a person, so it is deliberately not per client.
export class WindowLimiter {
  private windowStart = 0;
  private count = 0;
  constructor(private readonly maxPerSecond: number) {}

  allow(nowMs: number = Date.now()): boolean {
    const window = Math.floor(nowMs / 1000);
    if (window !== this.windowStart) {
      this.windowStart = window;
      this.count = 0;
    }
    this.count += 1;
    return this.count <= this.maxPerSecond;
  }
}

export interface CounterStore {
  increment(day: string, hit: Hit): Promise<void>;
}

export class MemoryStore implements CounterStore {
  readonly days = new Map<string, Map<string, number>>();
  async increment(day: string, hit: Hit): Promise<void> {
    const key = counterKey(hit);
    const bucket = this.days.get(day) ?? new Map<string, number>();
    bucket.set(key, (bucket.get(key) ?? 0) + 1);
    this.days.set(day, bucket);
  }
}

export function counterKey(hit: Hit): string {
  return `${hit.event}|${hit.lang}|${hit.path}`;
}

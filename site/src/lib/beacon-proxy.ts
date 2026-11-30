// Pure logic for the Pages Function that forwards /api/* to the beacon service.
// The visitor's address and every other identifying header stop here: only the
// headers the beacon needs to count (or to honour an opt-out) travel upstream.

export const FORWARDED_HEADERS = ["content-type", "dnt", "sec-gpc"] as const;

const ALLOWED_METHODS = new Set(["POST", "OPTIONS"]);

export type UpstreamPlan =
  | { kind: "reject"; status: number }
  | { kind: "forward"; url: string; method: string; headers: Record<string, string> };

export function planUpstream(
  request: Pick<Request, "method" | "url" | "headers">,
  origin: string | undefined,
): UpstreamPlan {
  if (!origin) return { kind: "reject", status: 404 };
  if (!ALLOWED_METHODS.has(request.method)) return { kind: "reject", status: 405 };
  const { pathname } = new URL(request.url);
  const headers: Record<string, string> = {};
  for (const name of FORWARDED_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers[name] = value;
  }
  return { kind: "forward", url: `${origin.replace(/\/+$/, "")}${pathname}`, method: request.method, headers };
}

// Cloudflare Pages Function: same-origin entry for the beacon (gerzain.ca/api/*).
// It forwards the request to the Cloud Run service named by BEACON_ORIGIN and
// returns only the status code. No visitor header crosses (see beacon-proxy.ts).
import { planUpstream } from "../../src/lib/beacon-proxy";

interface Env {
  BEACON_ORIGIN?: string;
}

interface Context {
  request: Request;
  env: Env;
}

export async function onRequest({ request, env }: Context): Promise<Response> {
  const plan = planUpstream(request, env.BEACON_ORIGIN);
  if (plan.kind === "reject") return new Response(null, { status: plan.status });
  const upstream = await fetch(plan.url, {
    method: plan.method,
    headers: plan.headers,
    body: plan.method === "POST" ? await request.arrayBuffer() : null,
  });
  return new Response(null, { status: upstream.status });
}

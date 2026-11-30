import { describe, expect, it } from "vitest";
import { planUpstream } from "./beacon-proxy";

const ORIGIN = "https://beacon.example.run.app";

function req(method: string, headers: Record<string, string> = {}) {
  return { method, url: "https://gerzain.ca/api/beacon?x=1", headers: new Headers(headers) };
}

describe("planUpstream", () => {
  it("rejects with 404 when no upstream is configured", () => {
    expect(planUpstream(req("POST"), undefined)).toEqual({ kind: "reject", status: 404 });
  });

  it("rejects methods the beacon does not accept", () => {
    expect(planUpstream(req("GET"), ORIGIN)).toEqual({ kind: "reject", status: 405 });
  });

  it("forwards only the path and the allowed headers, never the visitor's address", () => {
    const plan = planUpstream(
      req("POST", {
        "content-type": "application/json",
        dnt: "1",
        "cf-connecting-ip": "203.0.113.7",
        "x-forwarded-for": "203.0.113.7",
        "user-agent": "Mozilla/5.0",
        cookie: "a=b",
      }),
      `${ORIGIN}/`,
    );
    expect(plan).toEqual({
      kind: "forward",
      url: `${ORIGIN}/api/beacon`,
      method: "POST",
      headers: { "content-type": "application/json", dnt: "1" },
    });
  });
});

import { describe, expect, it } from "vitest";
import {
  MemoryStore,
  WindowLimiter,
  counterKey,
  dayKey,
  normalizePath,
  optedOut,
  parseHit,
} from "./beacon.js";

describe("parseHit", () => {
  it("accepts a well-formed pageview", () => {
    const r = parseHit({ event: "pageview", lang: "en", path: "/en" });
    expect(r).toEqual({ ok: true, hit: { event: "pageview", lang: "en", path: "/en/" } });
  });

  it("rejects any unexpected field, so identifiers can never be stored", () => {
    for (const extra of ["email", "ip", "userAgent", "location", "id"]) {
      const r = parseHit({ event: "pageview", lang: "en", path: "/en/", [extra]: "x" });
      expect(r.ok).toBe(false);
    }
  });

  it("rejects events outside the vocabulary", () => {
    expect(parseHit({ event: "identify", lang: "en", path: "/en/" }).ok).toBe(false);
  });

  it("rejects unknown languages and malformed paths", () => {
    expect(parseHit({ event: "pageview", lang: "de", path: "/de/" }).ok).toBe(false);
    expect(parseHit({ event: "pageview", lang: "en", path: "en" }).ok).toBe(false);
    expect(parseHit({ event: "pageview", lang: "en", path: "/en/?q=1" }).ok).toBe(false);
    expect(parseHit({ event: "pageview", lang: "en", path: "/en/#x" }).ok).toBe(false);
    expect(parseHit({ event: "pageview", lang: "en", path: `/${"a".repeat(200)}` }).ok).toBe(false);
  });

  it("rejects non-objects", () => {
    expect(parseHit(null).ok).toBe(false);
    expect(parseHit([]).ok).toBe(false);
    expect(parseHit("pageview").ok).toBe(false);
  });
});

describe("normalizePath", () => {
  it("adds the trailing slash and collapses duplicates", () => {
    expect(normalizePath("/en")).toBe("/en/");
    expect(normalizePath("/en//cases")).toBe("/en/cases/");
    expect(normalizePath("/")).toBe("/");
  });
});

describe("optedOut", () => {
  it("honours DNT and GPC", () => {
    expect(optedOut({ dnt: "1" })).toBe(true);
    expect(optedOut({ "sec-gpc": "1" })).toBe(true);
    expect(optedOut({ dnt: "0" })).toBe(false);
    expect(optedOut({})).toBe(false);
  });
});

describe("dayKey", () => {
  it("is the UTC date", () => {
    expect(dayKey(new Date("2026-09-28T23:59:59Z"))).toBe("2026-09-28");
    expect(dayKey(new Date("2026-09-29T00:00:01Z"))).toBe("2026-09-29");
  });
});

describe("WindowLimiter", () => {
  it("allows up to the maximum per second and resets on the next second", () => {
    const l = new WindowLimiter(2);
    expect(l.allow(1000)).toBe(true);
    expect(l.allow(1500)).toBe(true);
    expect(l.allow(1900)).toBe(false);
    expect(l.allow(2000)).toBe(true);
  });
});

describe("MemoryStore", () => {
  it("counts per day and per event, language and path, nothing else", async () => {
    const s = new MemoryStore();
    const hit = { event: "pageview" as const, lang: "en" as const, path: "/en/" };
    await s.increment("2026-09-28", hit);
    await s.increment("2026-09-28", hit);
    expect(s.days.get("2026-09-28")?.get(counterKey(hit))).toBe(2);
    expect([...(s.days.get("2026-09-28")?.keys() ?? [])]).toEqual(["pageview|en|/en/"]);
  });
});

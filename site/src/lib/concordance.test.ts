import { describe, expect, it } from "vitest";
import { verdict, wilson } from "./concordance";

describe("wilson", () => {
  it("matches a known Wilson interval (x=97, n=120)", () => {
    const c = wilson(97, 120);
    expect(c.p).toBe(80.8);
    expect(c.low).toBe(72.9);
    expect(c.high).toBe(86.9);
  });
  it("stays inside 0 to 100 at the extremes", () => {
    expect(wilson(0, 10).low).toBe(0);
    expect(wilson(10, 10).high).toBe(100);
    expect(wilson(5, 0)).toEqual({ p: 0, low: 0, high: 0 });
  });
  it("clamps agreements to n", () => {
    expect(wilson(50, 10).p).toBe(100);
  });
});

describe("verdict", () => {
  it("clears only when the lower bound clears the target", () => {
    expect(verdict({ p: 81, low: 80, high: 90 }, 80)).toBe("cleared");
    expect(verdict({ p: 81, low: 73, high: 89 }, 80)).toBe("point-only");
    expect(verdict({ p: 79.9, low: 70, high: 88 }, 80)).toBe("missed");
  });
});

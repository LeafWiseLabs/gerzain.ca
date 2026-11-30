import { describe, expect, it } from "vitest";
import { label, mask, rate, toCsv } from "./privacy-threshold";

describe("mask", () => {
  it("has exactly three states", () => {
    expect(mask(0, 5)).toEqual({ state: "zero" });
    expect(mask(4, 5)).toEqual({ state: "hidden", threshold: 5 });
    expect(mask(5, 5)).toEqual({ state: "visible", value: 5 });
  });
});

describe("rate", () => {
  it("exists only when numerator and denominator both reach N", () => {
    expect(rate(4, 40, 5)).toEqual({ state: "hidden", threshold: 5 });
    expect(rate(20, 4, 5)).toEqual({ state: "hidden", threshold: 5 });
    expect(rate(20, 40, 5)).toEqual({ state: "visible", value: 50 });
  });
  it("is zero-state with no denominator", () => {
    expect(rate(0, 0, 5)).toEqual({ state: "zero" });
  });
  it("rounds to one decimal", () => {
    expect(rate(12, 21, 5)).toEqual({ state: "visible", value: 57.1 });
  });
});

describe("toCsv", () => {
  it("applies the same mask as the display, so a hidden count never reaches the file", () => {
    const csv = toCsv([{ session: "S4", started: 9, finished: 4 }], 5);
    expect(csv).toBe("session,started,finished,completion_rate\nS4,9,below 5,below 5");
    expect(csv).not.toContain(",4,");
  });
});

describe("label", () => {
  it("never prints a hidden value", () => {
    expect(label(mask(3, 5))).toBe("below 5");
    expect(label(mask(7, 5), "%")).toBe("7%");
  });
});

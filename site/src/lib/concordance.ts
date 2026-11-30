// Wilson score interval for a binomial proportion, the interval used when a
// validation study reports "agreement with experts" on a sample of n items.

export type Concordance = {
  p: number; // point estimate, percent
  low: number; // lower bound, percent
  high: number; // upper bound, percent
};

export function wilson(agreements: number, n: number, z = 1.96): Concordance {
  if (n <= 0) return { p: 0, low: 0, high: 0 };
  const x = Math.min(Math.max(agreements, 0), n);
  const p = x / n;
  const z2 = z * z;
  const denom = 1 + z2 / n;
  const centre = (p + z2 / (2 * n)) / denom;
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return {
    p: round1(p * 100),
    low: round1(Math.max(0, centre - half) * 100),
    high: round1(Math.min(1, centre + half) * 100),
  };
}

export type Verdict = "cleared" | "point-only" | "missed";

// A target is cleared when the lower bound clears it; met by the point estimate
// alone, it is reported as exactly that, with no rounding in its own favour.
export function verdict(c: Concordance, targetPercent: number): Verdict {
  if (c.low >= targetPercent) return "cleared";
  if (c.p >= targetPercent) return "point-only";
  return "missed";
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

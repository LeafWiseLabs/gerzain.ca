// The privacy threshold as a data type (case: anonymous learning platform).
// Every count has three states: zero, hidden below N, visible at N or more.
// A rate exists only when numerator and denominator both reach N, because a
// rate next to a visible count reconstructs the hidden one.

export type Masked =
  | { state: "zero" }
  | { state: "hidden"; threshold: number }
  | { state: "visible"; value: number };

export function mask(value: number, threshold: number): Masked {
  if (value <= 0) return { state: "zero" };
  if (value < threshold) return { state: "hidden", threshold };
  return { state: "visible", value };
}

export function rate(numerator: number, denominator: number, threshold: number): Masked {
  if (denominator <= 0) return { state: "zero" };
  const n = mask(numerator, threshold);
  const d = mask(denominator, threshold);
  if (n.state !== "visible" || d.state !== "visible") return { state: "hidden", threshold };
  return { state: "visible", value: Math.round((numerator / denominator) * 1000) / 10 };
}

export function label(m: Masked, unit = ""): string {
  switch (m.state) {
    case "zero":
      return "0";
    case "hidden":
      return `below ${m.threshold}`;
    case "visible":
      return `${m.value}${unit}`;
  }
}

// The export applies the same function: there is no second place to forget.
export function toCsv(
  rows: { session: string; started: number; finished: number }[],
  threshold: number,
): string {
  const head = "session,started,finished,completion_rate";
  const body = rows.map((r) =>
    [
      r.session,
      label(mask(r.started, threshold)),
      label(mask(r.finished, threshold)),
      label(rate(r.finished, r.started, threshold), "%"),
    ].join(","),
  );
  return [head, ...body].join("\n");
}

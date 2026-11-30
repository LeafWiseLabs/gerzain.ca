"use client";

import { useMemo, useState } from "react";
import { verdict, wilson } from "@/lib/concordance";

// Synthetic defaults. Not the figures of any client study.
const DEFAULTS = { n: 120, agreements: 97, target: 80, ceiling: 45 };

const W = 560;
const PAD = 24;

export function ConcordanceDemo() {
  const [n, setN] = useState(DEFAULTS.n);
  const [agreements, setAgreements] = useState(DEFAULTS.agreements);
  const [target, setTarget] = useState(DEFAULTS.target);
  const [ceiling, setCeiling] = useState(DEFAULTS.ceiling);

  const c = useMemo(() => wilson(agreements, n), [agreements, n]);
  const v = verdict(c, target);
  const x = (pct: number) => PAD + ((W - 2 * PAD) * pct) / 100;

  const verdictText: Record<typeof v, string> = {
    cleared: "The target is cleared: the lower bound of the interval is at or above it.",
    "point-only":
      "The point estimate clears the target, the lower bound does not. That is what the report says, with no rounding in its own favour.",
    missed: "The point estimate is below the target.",
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Items labeled blind (n)" value={n} min={10} max={2000} onChange={setN} />
        <Field
          label="Items where the AI agreed with the expert"
          value={agreements}
          min={0}
          max={n}
          onChange={setAgreements}
        />
        <Field label="Contractual target (%)" value={target} min={1} max={100} onChange={setTarget} />
        <Field
          label="Human ceiling: exact agreement among experts (%)"
          value={ceiling}
          min={1}
          max={100}
          onChange={setCeiling}
        />
      </div>

      <div className="rounded-lg border border-line p-5">
        <p className="text-sm text-muted">Agreement AI vs. expert</p>
        <p className="mt-1 text-4xl font-semibold">
          {c.p}%{" "}
          <span className="text-base font-normal text-muted tabular-nums">
            95% interval {c.low} to {c.high}
          </span>
        </p>
        <p className="mt-3 text-sm leading-relaxed">{verdictText[v]}</p>
      </div>

      <figure>
        <figcaption className="text-sm font-medium">Where the interval sits</figcaption>
        <svg viewBox={`0 0 ${W} 96`} className="mt-3 w-full max-w-xl" role="img" aria-label="Interval plot">
          <line x1={x(0)} x2={x(100)} y1={48} y2={48} className="stroke-line" strokeWidth={1} />
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={44} y2={52} className="stroke-line" strokeWidth={1} />
              <text x={x(t)} y={70} textAnchor="middle" className="fill-muted text-[11px] tabular-nums">
                {t}%
              </text>
            </g>
          ))}
          <line
            x1={x(target)}
            x2={x(target)}
            y1={16}
            y2={56}
            className="stroke-foreground"
            strokeWidth={1.5}
          />
          <text x={x(target)} y={12} textAnchor="middle" className="fill-foreground text-[11px]">
            target {target}%
          </text>
          <line
            x1={x(ceiling)}
            x2={x(ceiling)}
            y1={40}
            y2={80}
            className="stroke-muted"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
          <text x={x(ceiling)} y={92} textAnchor="middle" className="fill-muted text-[11px]">
            human ceiling {ceiling}%
          </text>
          <line x1={x(c.low)} x2={x(c.high)} y1={48} y2={48} className="stroke-chart" strokeWidth={2} />
          <circle cx={x(c.p)} cy={48} r={5} className="fill-chart stroke-background" strokeWidth={2}>
            <title>{`Point estimate ${c.p}%, interval ${c.low} to ${c.high}`}</title>
          </circle>
        </svg>
        <p className="mt-2 text-sm text-muted">
          The ceiling is how often the experts agree exactly with each other. An AI cannot be expected to agree with them more often than they agree among themselves, so the number is published next to it.
        </p>
      </figure>

      <div className="text-sm leading-relaxed">
        <p className="font-medium">What this calculator refuses to do</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Round the point estimate up to the target.</li>
          <li>Report the point estimate without its interval.</li>
          <li>Drop the items or the labelers that pull the number down. If a labeler is excluded, the reason has to be statistical, not convenient.</li>
        </ul>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(clamp(Number(e.target.value), min, max))}
        className="mt-1 w-full rounded-md border border-line bg-background px-3 py-1.5 tabular-nums"
      />
    </label>
  );
}

function clamp(v: number, min: number, max: number): number {
  if (Number.isNaN(v)) return min;
  return Math.min(Math.max(v, min), max);
}

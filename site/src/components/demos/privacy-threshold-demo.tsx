"use client";

import { useMemo, useState } from "react";
import { label, mask, rate, toCsv } from "@/lib/privacy-threshold";

// Synthetic completion data for a five-session course. Invented for this page.
const ROWS = [
  { session: "Session 1", started: 48, finished: 41 },
  { session: "Session 2", started: 33, finished: 24 },
  { session: "Session 3", started: 21, finished: 12 },
  { session: "Session 4", started: 9, finished: 4 },
  { session: "Session 5", started: 3, finished: 0 },
];

const CHART_H = 180;
const BAR_W = 24;
const SLOT_W = 96;
const MAX = Math.max(...ROWS.map((r) => r.started));

export function PrivacyThresholdDemo() {
  const [threshold, setThreshold] = useState(5);
  const csv = useMemo(() => toCsv(ROWS, threshold), [threshold]);

  const download = () => {
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `completion-n${threshold}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <label className="block">
        <span className="text-sm font-medium">
          Privacy threshold N: <span className="tabular-nums">{threshold}</span>
        </span>
        <input
          type="range"
          min={1}
          max={15}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="mt-2 w-full max-w-md accent-chart"
          aria-label="Privacy threshold N"
        />
        <span className="mt-1 block text-sm text-muted">
          Any count below N is hidden. Move the slider and watch the bars, the rates and the export change together.
        </span>
      </label>

      <figure>
        <figcaption className="text-sm font-medium">Learners who finished each session</figcaption>
        <svg
          viewBox={`0 0 ${SLOT_W * ROWS.length} ${CHART_H + 48}`}
          className="mt-3 w-full max-w-xl"
          role="img"
          aria-label="Bar chart of learners who finished each session, with counts below the threshold hidden"
        >
          <line
            x1={0}
            x2={SLOT_W * ROWS.length}
            y1={CHART_H}
            y2={CHART_H}
            className="stroke-line"
            strokeWidth={1}
          />
          {ROWS.map((r, i) => {
            const m = mask(r.finished, threshold);
            const x = i * SLOT_W + (SLOT_W - BAR_W) / 2;
            const value = m.state === "visible" ? m.value : m.state === "hidden" ? threshold : 0;
            const h = Math.max(0, Math.round((value / MAX) * CHART_H));
            const y = CHART_H - h;
            const text = label(m);
            return (
              <g key={r.session}>
                <title>{`${r.session}: ${text}`}</title>
                {m.state === "hidden" ? (
                  <rect
                    x={x + 0.75}
                    y={y + 0.75}
                    width={BAR_W - 1.5}
                    height={Math.max(0, h - 1.5)}
                    rx={4}
                    fill="none"
                    className="stroke-chart"
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                ) : h > 0 ? (
                  <path
                    d={`M${x},${CHART_H} v${-(h - 4)} a4,4 0 0 1 4,-4 h${BAR_W - 8} a4,4 0 0 1 4,4 v${h - 4} z`}
                    className="fill-chart"
                  />
                ) : null}
                <text
                  x={x + BAR_W / 2}
                  y={y - 6}
                  textAnchor="middle"
                  className="fill-foreground text-[11px] tabular-nums"
                >
                  {text}
                </text>
                <text
                  x={i * SLOT_W + SLOT_W / 2}
                  y={CHART_H + 20}
                  textAnchor="middle"
                  className="fill-muted text-[11px]"
                >
                  {r.session}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-sm text-muted">
          A dashed outline marks a hidden count: it is drawn at the height of N, never at its real value.
        </p>
      </figure>

      <div className="overflow-x-auto">
        <table className="w-full max-w-xl text-sm">
          <caption className="text-left text-sm font-medium">Same data as a table, with rates</caption>
          <thead>
            <tr className="text-left text-muted">
              <th className="py-2 pr-4 font-normal">Session</th>
              <th className="py-2 pr-4 font-normal">Started</th>
              <th className="py-2 pr-4 font-normal">Finished</th>
              <th className="py-2 font-normal">Completion rate</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {ROWS.map((r) => (
              <tr key={r.session} className="border-t border-line">
                <td className="py-2 pr-4">{r.session}</td>
                <td className="py-2 pr-4">{label(mask(r.started, threshold))}</td>
                <td className="py-2 pr-4">{label(mask(r.finished, threshold))}</td>
                <td className="py-2">{label(rate(r.finished, r.started, threshold), "%")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-muted">
          A rate exists only when both sides of the fraction are visible. Otherwise a visible rate next to a visible count would reconstruct the hidden one.
        </p>
      </div>

      <div>
        <p className="text-sm font-medium">The export inherits the mask</p>
        <pre className="mt-2 max-w-xl overflow-x-auto rounded-md border border-line bg-surface p-3 text-xs leading-relaxed">
          {csv}
        </pre>
        <button
          type="button"
          onClick={download}
          className="mt-3 rounded-md border border-line px-3 py-1.5 text-sm font-medium hover:bg-surface"
        >
          Download this CSV
        </button>
        <p className="mt-2 text-sm text-muted">
          The mask lives in the aggregation layer, so the dashboard, the CSV and any report inherit it. There is no second place to forget.
        </p>
      </div>
    </div>
  );
}

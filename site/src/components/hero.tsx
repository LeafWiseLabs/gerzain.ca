import Link from "next/link";
import type { Copy } from "@/lib/copy";
import { PERSON, type Locale, localePath } from "@/lib/site";

const d = (v: string) => ({ "--d": v }) as React.CSSProperties;

// Full-viewport opening: copy anchored to the bottom, three backed figures
// under it. The badge carries the person's name; the H1 stays the title (D7).
export function Hero({ lang, copy }: { lang: Locale; copy: Copy }) {
  const h = copy.headline;
  return (
    <section className="relative z-10 flex min-h-[calc(100svh-72px)] flex-col">
      <div className="flex flex-1 items-end justify-center px-6 pt-2 pb-16 sm:pb-[85px]">
        <div className="flex w-full max-w-[860px] flex-col items-center text-center">
          <p className="badge appear appear--pop mb-[22px]" style={d("0.22s")}>
            <Sparkle />
            {PERSON.name}
          </p>
          <h1 className="headline flex flex-col items-center text-[36px] font-medium leading-[1.12] tracking-[-0.045em] sm:text-[48px] lg:text-[64px] 2xl:text-[76px]">
            <span className="headline-line appear appear--mask" style={d("0.42s")}>
              {h.line1}
            </span>
            <span className="headline-line appear appear--mask" style={d("0.62s")}>
              {h.line2Before}
              <em>{h.line2Em}</em>
              {h.line2After}
            </span>
          </h1>
          <p
            className="appear appear--soft appear--long mt-[18px] max-w-[470px] text-[15.5px] leading-[1.55] tracking-[-0.015em] text-muted lg:max-w-[540px] lg:text-[18px]"
            style={d("0.82s")}
          >
            {copy.thesis}
          </p>
          <p className="appear appear--soft appear--long mt-3 max-w-[470px] text-[13.5px] leading-[1.55] text-muted/80" style={d("0.9s")}>
            {copy.status}
          </p>
          <div className="mt-[26px] flex w-full flex-col flex-wrap justify-center gap-2.5 sm:w-auto sm:flex-row">
            <Link
              href={`${localePath(lang)}#start-here`}
              className="btn btn--solid appear appear--btn w-full sm:w-auto"
              style={d("0.96s")}
            >
              {copy.casesCta}
            </Link>
            <a
              href={PERSON.linkedin}
              rel="me noopener"
              className="btn btn--ghost appear appear--side w-full sm:w-auto"
              style={d("1.10s")}
            >
              {copy.linkedinCta}
            </a>
          </div>
        </div>
      </div>
      <ul className="flex flex-col items-center gap-4 px-6 pb-[max(28px,env(safe-area-inset-bottom))] text-stat sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-[72px] sm:pb-9 lg:px-24 lg:pb-11">
        {copy.stats.map((s, i) => (
          <li
            key={s.figure}
            className="appear appear--stat inline-flex w-full max-w-sm items-center gap-3.5 text-left text-[13.5px] tracking-[-0.015em] sm:w-auto sm:max-w-none lg:text-[15px]"
            style={d(["1.12s", "1.28s", "1.44s"][i] ?? "1.5s")}
          >
            <StatIcon kind={s.icon} />
            <span>
              <span className="font-semibold text-foreground">{s.figure}</span> {s.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Sparkle() {
  return (
    <svg className="badge-star" width="18" height="20" viewBox="0 0 24 24" fill="white" aria-hidden>
      <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
    </svg>
  );
}

// Four inline marks: a confidence interval with its point estimate (measured), a
// closed lock (privacy), a stacked database (records) and a falling line (cost).
// No image files.
function StatIcon({ kind }: { kind: Copy["stats"][number]["icon"] }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "#e8e8e8", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === "interval")
    return (
      <svg {...common}>
        <path d="M4 12h16" />
        <path d="M6.5 8.5v7M17.5 8.5v7" />
        <circle cx="13" cy="12" r="2.4" fill="rgba(255,255,255,0.12)" />
      </svg>
    );
  if (kind === "lock")
    return (
      <svg {...common}>
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="rgba(255,255,255,0.12)" />
        <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
        <circle cx="12" cy="15.5" r="1.3" fill="#e8e8e8" stroke="none" />
      </svg>
    );
  if (kind === "records")
    return (
      <svg {...common}>
        <ellipse cx="12" cy="6" rx="7" ry="2.6" fill="rgba(255,255,255,0.12)" />
        <path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
        <path d="M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M4 7l5.5 5.5 3.5-3.5L20 16" />
      <path d="M20 11.5V16h-4.5" />
    </svg>
  );
}

import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Locale } from "@/lib/site";

// Case registry. The markdown lives in src/content/<locale>/cases/<slug>.md and is
// copied from the internal repository only after sign-off and a PII sweep.
// Every figure shown on a card must appear, with its method, in the case itself.
// The tag names the domain and the adjective of the thesis the case proves (D47).
export type CaseCard = {
  slug: string;
  tag: string;
  title: string;
  figure: string;
  figureLabel: string;
  line: string;
};

export const CASES: Record<Locale, readonly CaseCard[]> = {
  en: [
    {
      slug: "clinical-ai-honest-measurement",
      tag: "Clinical AI · measured",
      title: "Clinical AI with honest measurement",
      figure: "81.6 %",
      figureLabel: "agreement with expert counselors on high-risk calls, 95% interval 73.8 to 89.3, on 129 blind-labeled calls",
      line: "An AI system reads every call to a national mental health helpline the way an experienced counselor would; a blind validation study says how close it gets, with the human ceiling published next to it.",
    },
    {
      slug: "agent-and-method",
      tag: "Autonomous agents · operated",
      title: "An in-house agent that runs a company's operations, with a human gate on anything that can do harm",
      figure: "83 %",
      figureLabel: "lower daily API cost over three days after one structural change, measured on the billing export",
      line: "An autonomous agent runs a company's operations and stops before anything irreversible; the same discipline runs a portfolio of 17 projects.",
    },
    {
      slug: "anonymous-learning-platform",
      tag: "Learning · private",
      title: "An anonymous learning platform in production for Johns Hopkins",
      figure: "Zero",
      figureLabel: "personal data of learners persisted, verified by audit",
      line: "Nobody can know who took the course; the client still gets the completion analytics it has to report.",
    },
  ],
  es: [],
  fr: [],
};

// Cases in preparation: shown on the home page so every domain is visible, without
// a link and without figures. Empty since the helpline case was published;
// kept for the next case that has to be announced before it can be published.
export type UpcomingCase = { tag: string; title: string; line: string };

export const UPCOMING: Record<Locale, readonly UpcomingCase[]> = {
  en: [],
  es: [],
  fr: [],
};

export function findCase(locale: Locale, slug: string): CaseCard | undefined {
  return CASES[locale].find((c) => c.slug === slug);
}

export async function readCaseMarkdown(
  locale: Locale,
  slug: string,
): Promise<string> {
  const file = path.join(
    process.cwd(),
    "src",
    "content",
    locale,
    "cases",
    `${slug}.md`,
  );
  return readFile(file, "utf8");
}

import type { Locale } from "@/lib/site";

// Demo registry and interface copy. Both demos run in the browser on synthetic
// data (master plan §5.3); nothing here comes from a client's system.
export type DemoSlug = "privacy-threshold" | "concordance";

export type DemoCard = {
  slug: DemoSlug;
  title: string;
  line: string;
};

export type DemosCopy = {
  heading: string;
  lead: string;
  open: string;
  synthetic: string;
  demos: DemoCard[];
};

export const DEMOS: Record<Locale, DemosCopy | null> = {
  en: {
    heading: "Try it",
    lead: "Two pieces that run in your browser on synthetic data. No server, no tracking.",
    open: "Open the demo",
    synthetic:
      "Synthetic data. The logic is the one used in production; the numbers are invented for this page.",
    demos: [
      {
        slug: "concordance",
        title: "Concordance calculator",
        line: "Agreement between an AI and experts, with its confidence interval and the human ceiling next to it.",
      },
      {
        slug: "privacy-threshold",
        title: "The privacy threshold in action",
        line: "Counts below N are hidden, rates disappear when either side of the fraction is hidden, and the export inherits the mask.",
      },
    ],
  },
  es: null,
  fr: null,
};

export function findDemo(locale: Locale, slug: string): DemoCard | undefined {
  return DEMOS[locale]?.demos.find((d) => d.slug === slug);
}

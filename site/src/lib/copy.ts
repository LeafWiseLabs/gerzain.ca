import type { Locale } from "@/lib/site";

// Interface copy per locale. Each language is written from scratch, never translated
// (D11). Only English is filled in until the English site is complete (D15).
export type Copy = {
  htmlTitle: string;
  description: string;
  thesis: string;
  status: string;
  casesHeading: string;
  casesCta: string;
  readCase: string;
  inPreparation: string;
  contactHeading: string;
  contactLine: string;
  linkedinCta: string;
  backHome: string;
  otherCases: string;
  footerPrivacy: string;
  footerCaseStudy: string;
  nav: { label: string; href: string }[];
  headerCta: string;
  menuOpen: string;
  menuClose: string;
  /* Headline: two lines; the marked word takes the serif accent. */
  headline: { line1: string; line2Before: string; line2Em: string; line2After: string };
  /* Three figures under the hero, one per domain. Each must already appear, backed, in the site. */
  stats: { figure: string; label: string; icon: "interval" | "cost" | "lock" | "records" }[];
};

export const COPY: Record<Locale, Copy> = {
  en: {
    htmlTitle: "Gerzain Oledo Nakamura, AI Solutions Architect for Health & Learning",
    description:
      "AI systems for health and learning where privacy is a product requirement. Case studies with verifiable results, built and operated from Toronto.",
    thesis:
      "I design, build and run AI systems where privacy is a product requirement, not an afterthought. Measured against expert judgment, private by construction, operated in production: clinical AI, anonymous learning platforms, autonomous agents.",
    status:
      "Open to senior roles and partnerships in Canada: AI architecture, health-tech and learning platforms. Based in Toronto.",
    casesHeading: "Cases",
    casesCta: "See the cases",
    readCase: "Read the case",
    inPreparation: "Case in preparation",
    contactHeading: "Contact",
    contactLine: "The fastest way to reach me is LinkedIn.",
    linkedinCta: "LinkedIn profile",
    backHome: "Back to the start",
    otherCases: "Other cases",
    footerPrivacy:
      "This site sets no cookies, loads nothing from third parties and keeps no identifiers. Page views are counted per day, without visitors. Do Not Track and Global Privacy Control are honoured.",
    footerCaseStudy:
      "The site is its own case study: its architecture decisions, privacy choices and analytics are documented in its public repository:",
    nav: [
      { label: "Cases", href: "#start-here" },
      { label: "Try it", href: "#try-it" },
      { label: "How I work", href: "#how-i-work" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: "Book 20 minutes",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    headline: {
      line1: "AI Solutions Architect",
      line2Before: "for Health & ",
      line2Em: "Learning",
      line2After: ".",
    },
    stats: [
      { figure: "81.6%", label: "agreement with expert counselors on high-risk calls, 95% interval 73.8 to 89.3", icon: "interval" },
      { figure: "83%", label: "lower daily agent API cost over three days, from the billing export", icon: "cost" },
      { figure: "Zero", label: "learner identities stored, verified by audit", icon: "lock" },
    ],
  },
  es: {
    htmlTitle: "",
    description: "",
    thesis: "",
    status: "",
    casesHeading: "",
    casesCta: "",
    readCase: "",
    inPreparation: "",
    contactHeading: "",
    contactLine: "",
    linkedinCta: "",
    backHome: "",
    otherCases: "",
    footerPrivacy: "",
    footerCaseStudy: "",
    nav: [],
    headerCta: "",
    menuOpen: "",
    menuClose: "",
    headline: { line1: "", line2Before: "", line2Em: "", line2After: "" },
    stats: [],
  },
  fr: {
    htmlTitle: "",
    description: "",
    thesis: "",
    status: "",
    casesHeading: "",
    casesCta: "",
    readCase: "",
    inPreparation: "",
    contactHeading: "",
    contactLine: "",
    linkedinCta: "",
    backHome: "",
    otherCases: "",
    footerPrivacy: "",
    footerCaseStudy: "",
    nav: [],
    headerCta: "",
    menuOpen: "",
    menuClose: "",
    headline: { line1: "", line2Before: "", line2Em: "", line2After: "" },
    stats: [],
  },
};

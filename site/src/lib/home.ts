import type { DemoSlug } from "@/lib/demos";
import type { CredentialIconKind } from "@/components/credential-icon";
import { REPO_LABEL, REPO_URL, type Locale } from "@/lib/site";

// Home page blocks 5 to 11 (master plan §4.1). Each locale is written from scratch,
// never translated (D11); a locale is null until its content is complete (D15).
// Rules that this file must respect:
// - every figure appears with its method inside a case, or is backed in the internal
//   analysis (§6); nothing self-declared;
// - no career dates, years or counts of years (D17); project durations are fine;
// - clients are named, employers and own companies are not (D4, D23, D24); no logos;
// - the helpline study's results appear only as the case publishes them;
// - quick answers come from the approved FAQ (D40) and only cover what no other block
//   answers; they replace the conversational assistant, which was dropped (D43).

// A principle links to the case that proves it or, failing a case, to its demo.
export type Principle = { title: string; body: string; caseSlug?: string; demoSlug?: DemoSlug };
// `link` renders after the answer, for the one answer that points off the site.
export type FaqItem = { question: string; answer: string; link?: { label: string; href: string } };
export type Domain = { title: string; items: string[] };
export type Credential = {
  title: string;
  issuer: string;
  status?: string;
  verifyUrl?: string;
  certificateId?: string;
  image?: string;
  // Line mark used when there is no issuer-sanctioned badge image.
  icon?: CredentialIconKind;
};
export type HomeBlocks = {
  principlesHeading: string;
  principles: Principle[];
  domainsHeading: string;
  domainsLead: string;
  domains: Domain[];
  clientsHeading: string;
  clientsLead: string;
  clients: string[];
  credentialsHeading: string;
  credentials: Credential[];
  verifyLabel: string;
  certificateIdLabel: string;
  aboutHeading: string;
  about: string;
  faqHeading: string;
  faq: FaqItem[];
  contactHeading: string;
  contactLead: string;
  bookingLabel: string;
  linkedinLabel: string;
  emailLabel: string;
};

export const HOME: Record<Locale, HomeBlocks | null> = {
  en: {
    principlesHeading: "How I work",
    principles: [
      {
        title: "Privacy in the code, not in the policy.",
        body: "If a system must not know who you are, the data model, the headers, the logs and the rate limits are built so that it cannot. A privacy policy describes; the code enforces. The anonymous learning platform persists zero personal data of learners, verified by an audit of real responses and real database documents.",
        caseSlug: "anonymous-learning-platform",
      },
      {
        title: "Human judgment decides.",
        body: "In clinical work the AI suggests and pre-fills; the professional decides, and the AI never speaks to the person seeking help. An autonomous agent gets a human gate before it touches a credential. This is a design constraint written into the system, not a disclaimer.",
        caseSlug: "clinical-ai-honest-measurement",
      },
      {
        title: "Measure honestly, publish the ceiling.",
        body: "A number without its interval and its human ceiling misleads in both directions. When an AI system is validated, the labeling is blind, every labeler stays in the result, and the report says when a target is met by the point estimate but not by the lower bound.",
        caseSlug: "clinical-ai-honest-measurement",
      },
      {
        title: "Every decision on record, with what was turned down.",
        body: "Each project keeps a decision log: the option taken, the alternatives rejected and why. Superseding a decision is done in writing. The anonymous platform went live with 25 decisions on record, one of them superseded cleanly; the client received the log.",
        caseSlug: "anonymous-learning-platform",
      },
      {
        title: "Accountable for the whole system, with the client's team in the loop.",
        body: "Architecture, data, compliance, infrastructure, cost, backups, a runbook and the client relationship, delivered together. When a project needs it, the content layer too: instructional design, video and audio, interactive screens. The client sees data and reports; the system keeps running without me in the room.",
      },
      {
        title: "No lock-in. The client owns its content and its data.",
        body: "Open standards where they exist (SCORM, xAPI, LTI), packages served untouched so the client can take its course elsewhere, models behind a router with budgets so a provider can be swapped, and content and data that leave with the client at the end of an engagement.",
        caseSlug: "anonymous-learning-platform",
      },
    ],
    domainsHeading: "Where I have done it",
    domainsLead:
      "Three domains, each with what was built. Figures come from the project's own records; the cases carry the method.",
    domains: [
      {
        title: "Health",
        items: [
          "A clinical ecosystem for TERCET, a specialty clinic in Mexico City: patient module and CRM, 635,029 clinical records and 12,825 patients migrated, health-record and privacy compliance built into the product, passwordless access with anti-enumeration, 679 automated tests.",
          "A clinical AI system for a national mental health helpline in Mexico, run by Fundación Origen: data pipeline, risk detector with versioned prompts, and a blind validation study designed with the helpline's own counselors. Agreement with expert counselors on high-risk calls: 81.6% on 129 calls, 95% interval 73.8 to 89.3, published next to the human ceiling; 30,173 recordings transcribed and anonymized in two layers first.",
          "Online programs for clinicians and families with UNICEF México, IMSS, the National Institute of Public Health and Cinvestav.",
        ],
      },
      {
        title: "Learning",
        items: [
          "An AI tutor with a live video avatar for Rise Real Estate Academy in Calgary, embedded in the academy's Moodle through LTI 1.3 and grounded in the licensing textbooks with retrieval-augmented generation. In production.",
          "An anonymous learning platform in production for Johns Hopkins, where nobody can know who took the course and the client still gets its completion analytics.",
          "A Moodle LMS operated at up to 45,000 active users, with programs for clinical, public-sector and corporate audiences; three MOOCs redesigned with AI for CLIMSS, the IMSS learning platform; a five-module course on maternal and infant nutrition in emergencies for UNICEF, the National Institute of Public Health and UAM.",
        ],
      },
      {
        title: "Agents and operations",
        items: [
          "An autonomous operations agent with layered memory, scheduled jobs for the mechanical work and a human gate on credentials, migrated across two cloud providers and through four models from three vendors; one structural change lowered its daily API cost by 83% over the three days measured, on the billing export.",
          "A portfolio method: every project under one status board, a canonical registry of deadlines with alarms, numbered audit findings, and a compiled wiki of reusable patterns.",
        ],
      },
    ],
    clientsHeading: "Who I have worked with",
    clientsLead: "Clients and institutions, named without logos. Nobody on their teams is named anywhere on this site.",
    clients: [
      "Johns Hopkins Bloomberg School of Public Health, Moore Center",
      "UNICEF México",
      "IMSS, Fundación IMSS and CLIMSS",
      "Instituto Nacional de Salud Pública",
      "UAM Xochimilco",
      "Cinvestav",
      "Fundación Origen, Línea de Ayuda Origen",
      "TERCET",
      "Rise Real Estate Academy",
      "Grupo BAL",
      "Consejo de la Judicatura Federal",
      "Televisa",
      "BBVA",
      "UCB",
    ],
    credentialsHeading: "Credentials",
    credentials: [
      {
        title: "Google Cloud Certified: Generative AI Leader",
        issuer: "Google Cloud",
        verifyUrl:
          "https://www.credly.com/badges/be31071f-05d0-4986-971c-6cc614ac2b74/public_url",
        certificateId: "229fa4b4bfba40549efde2494319b4c5",
        image: "/credentials/generative-ai-leader-badge.png",
      },
      {
        title: "Google Cloud Associate Cloud Engineer",
        issuer: "Google Cloud",
        status: "In progress",
        icon: "cloud",
      },
      {
        title: "Data Analytics Certificate",
        issuer: "BrainStation, Toronto",
        icon: "chart",
      },
      {
        title: "Diploma in Project Management (PMP-aligned)",
        issuer: "MASPM, PMI Registered Education Provider",
        icon: "diploma",
      },
      {
        title: "Diploma, Desarrollo de Aplicaciones para Negocios",
        issuer: "Tecnológico de Monterrey",
        icon: "code",
      },
      {
        title: "Bachelor's degree, Marketing",
        issuer: "Universidad Tecnológica de México",
        icon: "degree",
      },
    ],
    verifyLabel: "Verify on Credly",
    certificateIdLabel: "Certificate ID",
    aboutHeading: "Who I am",
    about:
      "I like the problems that have no recipe: the ones that mix sensitive data, institutions that do not speak the same language, and technology that changes every month. I build the whole solution, document it so that it lives without me, and leave the last word to human judgment. Before software I produced audio and stories, and it shows: my courses are staged, not lectured. I work in English and Spanish.",
    faqHeading: "Quick answers",
    faq: [
      {
        question: "Why are there no dates or employers on this site?",
        answer:
          "Because it shows the work rather than a timeline: each case says what was built, for whom and how the result was measured. Clients are named; career dates, year counts and employers are not listed here.",
      },
      {
        question: "What is your technical stack?",
        answer:
          "Google Cloud and Azure; Next.js and TypeScript; PostgreSQL; Python; LLM APIs behind a router with budgets; n8n; Moodle with LTI 1.3; SCORM and xAPI.",
      },
      {
        question: "Is this site available in Spanish or French?",
        answer:
          "Not yet. Spanish and French versions are planned, each written from scratch rather than translated.",
      },
      {
        question: "Can I see the code of this site?",
        answer:
          "Yes. The site is its own case study, and its repository is public:",
        link: { label: REPO_LABEL, href: REPO_URL },
      },
    ],
    contactHeading: "Contact",
    contactLead: "No form, no tracking.",
    bookingLabel: "Book a 20-minute conversation",
    linkedinLabel: "Write to me on LinkedIn",
    emailLabel: "Email",
  },
  es: null,
  fr: null,
};

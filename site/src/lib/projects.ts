import type { Locale } from "@/lib/site";

// Personal projects: work built outside client engagements, shown apart from
// the cases. Same rules as the rest of the site: every figure is backed by the
// project's own code or tests, no dates, and AI-generated media says so.
export type ProjectSlug = "toques-toques";

export type Shot = { src: string; alt: string };
export type Block = { heading: string; paragraphs: string[] };

export type Project = {
  slug: ProjectSlug;
  title: string;
  tag: string;
  line: string;
  language: string;
  blocks: Block[];
  shots: Shot[];
  play: {
    heading: string;
    button: string;
    note: string;
    keys: string;
    fullscreen: string;
    close: string;
    frameTitle: string;
    phone: string;
  };
  install: { heading: string; body: string; link: string; limits: string };
  credits: string;
};

export type ProjectsCopy = {
  heading: string;
  lead: string;
  open: string;
  projects: Project[];
};

// Files served from /public. The game is one self-contained HTML file, linked
// without its extension as Pages serves it; the page loads it only when the
// visitor presses play.
export const GAME_SRC = "/games/toques-toques";
export const APK_HREF = "/toques.apk";

export const PROJECTS: Record<Locale, ProjectsCopy | null> = {
  en: {
    heading: "Off the clock",
    lead: "Made for a family gathering, not for a client. It is here because it was built and checked the way the client work is.",
    open: "See the project",
    projects: [
      {
        slug: "toques-toques",
        title: "Toques, toques",
        tag: "Family trivia game · TV and browser",
        line: "A pixel-art trivia game for a family gathering. A wrong answer on your turn gives you a simulated electric shock, and the voltage keeps climbing until the turn is over.",
        language: "The game is in Spanish.",
        blocks: [
          {
            heading: "How it plays",
            paragraphs: [
              "Players answer out loud and whoever holds the keyboard or the remote marks the answer. The first miss switches the current on, and it stays on for the rest of the turn: 5 volts, then 12, 25, 50 and 110, and at the fifth miss a blackout and a dare. The turn ends when the player reaches the agreed number of right answers; the current switches off and the next player starts at zero.",
              "Anyone else can try to steal half the points of a missed question, and loses that half on a wrong guess; the shocks stay with the player whose turn it is. At the end of each round the whole room votes on who gets a family shock.",
            ],
          },
          {
            heading: "How it was built",
            paragraphs: [
              "One TypeScript codebase, bundled into a single HTML file of about 13 MB that carries the questions, the voices, the music and the font. It opens in Chrome without a network. The TV app is a thin Android wrapper that loads the same file; it asks for no permissions and has no internet access.",
              "The rules live in an engine kept apart from the screen, and the test suite plays 2,000 simulated games against it. Each game checks that the right answer survives the shuffle, that every miss raises the voltage, that a failed steal costs points and never a shock, and that every player gets the same number of turns. Across those games the right answer lands in each of the four positions a quarter of the time, within two points.",
              "300 questions in eight categories and three levels, each with its own recorded reading. Every recording was transcribed and checked against the question it reads.",
              "It is played from the sofa, with the remote's arrows, OK and Back. The game draws its own on-screen keyboard for names, because the TV's keyboard did not open on the set it was tested on. Flashing stays below three times per second, and a gentle-motion setting removes the shaking and the flashes.",
              "I set the rules and changed them after playing the first version; an AI coding agent wrote most of the code under that direction, and the simulated games are how its work was checked.",
            ],
          },
        ],
        shots: [
          { src: "/projects/toques-toques/title.webp", alt: "Title screen: the words Toques, toques in pixel letters over a night city, with the shock operator on the left and two players on the right." },
          { src: "/projects/toques-toques/question.webp", alt: "A question with four colored answers, the player on the left wired to the shock operator on the right, and the voltage meter switched off." },
          { src: "/projects/toques-toques/shock.webp", alt: "After a wrong answer: the player receives a 5-volt shock and the screen says the current stays on." },
          { src: "/projects/toques-toques/steal.webp", alt: "Steal screen: the other three players can take the points of the missed question." },
        ],
        play: {
          heading: "Play it here",
          button: "Play in the browser",
          note: "Loads a 13 MB file and plays sound. The names you type stay in this browser. The game makes no requests of its own; it reads names with the browser's speech voice, which on some systems is an online service.",
          keys: "Enter to start. Arrows and Enter to move, 1 to 4 to answer, P to pause.",
          fullscreen: "Full screen",
          close: "Close the game",
          frameTitle: "Toques, toques, the game",
          phone: "The game is drawn for a TV-shaped screen and played with a keyboard or a remote. Open this page on a laptop to play it.",
        },
        install: {
          heading: "Install it on a TV",
          body: "On an Android TV, Google TV or Fire TV, open the Downloader app, type gerzain.ca/toques.apk and allow it to install. The download is about 9 MB.",
          link: "Download toques.apk",
          limits: "Samsung, LG and Roku TVs do not install Android apps; on those, play it from a laptop over HDMI.",
        },
        credits:
          "Voices: two AI-generated voices, made with Seed Audio 1.5 in Magnific; one announces the game and one reads the questions. Music: two public-domain carols and one original tune, synthesized in code. Font: Jersey 25, under the SIL Open Font License.",
      },
    ],
  },
  es: null,
  fr: null,
};

export function findProject(locale: Locale, slug: string): Project | undefined {
  return PROJECTS[locale]?.projects.find((p) => p.slug === slug);
}

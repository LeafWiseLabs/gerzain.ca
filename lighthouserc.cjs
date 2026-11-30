// Lighthouse CI: mobile profile (Lighthouse default), three runs per route,
// median scores. Accessibility, best practices and SEO must stay at or above
// 90. Performance must stay at or above 80: the GitHub runner measures about
// ten points below a workstation or production with simulated throttling
// (0.87 on the runner against 0.97 locally and 0.99 in production for the
// same build, 2026-10-05), so 80 here is the regression floor and the
// production figure in the exit gate (docs/adr/ADR-001) stays the target.
const routes = require("./scripts/routes.json");

const base = process.env.QUALITY_BASE_URL;
if (!base) throw new Error("lighthouserc: run through `pnpm quality`");

module.exports = {
  ci: {
    collect: {
      url: routes.map((route) => `${base}${route}`),
      numberOfRuns: 3,
      settings: {
        // The runner has no sandbox for Chrome; locally the flags are unused.
        chromeFlags: process.env.CI ? "--no-sandbox --disable-dev-shm-usage" : "",
      },
    },
    assert: {
      aggregationMethod: "median",
      assertions: {
        "categories:performance": ["error", { minScore: 0.8 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.9 }],
      },
    },
    upload: {
      // Reports stay on disk (uploaded as a workflow artifact), never on
      // Lighthouse's public temporary storage.
      target: "filesystem",
      outputDir: ".lighthouseci/reports",
    },
  },
};

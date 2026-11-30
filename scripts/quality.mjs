// Quality gate of the site: serves site/out, then runs Lighthouse CI, axe and
// linkinator against it. All three run even if one fails, so a single run
// shows every problem. Exit code is non-zero if any of them failed.
//
// Usage: pnpm build && pnpm quality
// It only ever measures the local export: pointing it at production would load
// the pages with the beacon active and count the audit as visits.
import { spawn, spawnSync } from "node:child_process";
import puppeteer from "puppeteer";

const PORT = 4173;
const base = `http://localhost:${PORT}`;
const env = {
  ...process.env,
  QUALITY_BASE_URL: base,
  // Lighthouse and axe use the same Chrome that puppeteer installed, so local
  // and CI measurements come from the same browser build.
  CHROME_PATH: await puppeteer.executablePath(),
};

// --no-port-switching: if 4173 is taken (an orphan from an aborted run), fail
// loudly instead of silently serving on another port.
const server = spawn(
  "pnpm",
  ["exec", "serve", "site/out", "-l", String(PORT), "-n", "-L", "--no-port-switching"],
  { stdio: "ignore" },
);

const steps = [
  ["Lighthouse", "pnpm", ["exec", "lhci", "autorun", "--config=lighthouserc.cjs"]],
  ["axe", "node", ["scripts/axe-check.mjs"]],
  [
    "linkinator",
    "pnpm",
    [
      "exec",
      "linkinator",
      `${base}/en/`,
      "--recurse",
      "--skip",
      "linkedin\\.com", // answers 999 to any automated client; known exception
      // Canonical, hreflang and sitemap URLs are absolute to production. A page
      // this very change introduces does not exist there yet, so they are
      // checked against the local export instead of the live site.
      "--url-rewrite-search",
      "^https://gerzain\\.ca/",
      "--url-rewrite-replace",
      `${base}/`,
      "--timeout",
      "15000",
      "--retry",
      "--retry-errors",
      "--verbosity",
      "ERROR",
    ],
  ],
];

const results = [];
try {
  await waitForServer(`${base}/en/`);
  for (const [name, cmd, args] of steps) {
    console.log(`\n=== ${name} ===`);
    const { status } = spawnSync(cmd, args, { stdio: "inherit", env });
    results.push([name, status === 0]);
  }
} finally {
  server.kill();
}

console.log("\n=== Quality ===");
for (const [name, ok] of results) console.log(`${ok ? "pass" : "FAIL"} ${name}`);
process.exit(results.every(([, ok]) => ok) ? 0 : 1);

async function waitForServer(url, attempts = 40) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server did not answer at ${url}`);
}

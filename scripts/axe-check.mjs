// WCAG 2.2 AA check with axe-core over the four public routes.
// Two viewports (phone 375x812, desktop 1280x800) plus the home page with the
// mobile menu open. Serious and critical violations fail the run; minor and
// moderate ones are printed so they can be fixed without blocking a merge.
// Same method as the exit gate of 2026-10-01 (docs/adr/ADR-001).
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import puppeteer from "puppeteer";

// axe-core is injected straight into the page (the @axe-core/puppeteer
// wrapper lags behind puppeteer releases).
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

const base = process.env.QUALITY_BASE_URL;
if (!base) throw new Error("axe-check: run through `pnpm quality`");
const routes = JSON.parse(readFileSync(new URL("./routes.json", import.meta.url), "utf8"));
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const viewports = [
  { name: "phone", width: 375, height: 812, isMobile: true, hasTouch: true },
  { name: "desktop", width: 1280, height: 800 },
];
const blocking = new Set(["serious", "critical"]);

const browser = await puppeteer.launch({
  args: process.env.CI ? ["--no-sandbox", "--disable-dev-shm-usage"] : [],
});

let blockingCount = 0;
let otherCount = 0;

async function audit(page, label) {
  await page.evaluate(axeSource);
  const results = await page.evaluate(
    (values) => window.axe.run(document, { runOnly: { type: "tag", values } }),
    tags,
  );
  for (const v of results.violations) {
    const isBlocking = blocking.has(v.impact ?? "");
    if (isBlocking) blockingCount += 1;
    else otherCount += 1;
    const first = v.nodes[0]?.target?.join(" ") ?? "";
    console.log(
      `${isBlocking ? "FAIL" : "warn"} ${label} ${v.id} [${v.impact}] ${v.nodes.length} node(s): ${v.help} (${first})`,
    );
  }
  if (results.violations.length === 0) console.log(`ok   ${label}`);
}

try {
  for (const viewport of viewports) {
    const page = await browser.newPage();
    await page.setViewport(viewport);
    // The site fades content in over ~2 s and honours prefers-reduced-motion.
    // Without this, a slow runner measures contrast mid-fade (partial opacity)
    // and reports a false positive; the gate audits the settled page.
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    for (const route of routes) {
      await page.goto(`${base}${route}`, { waitUntil: "networkidle0" });
      await audit(page, `${viewport.name} ${route}`);
    }
    if (viewport.name === "phone") {
      await page.goto(`${base}/en/`, { waitUntil: "networkidle0" });
      await page.click("button[aria-expanded]");
      await page.waitForSelector("button[aria-expanded='true']");
      await audit(page, `${viewport.name} /en/ (menu open)`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}

console.log(`axe: ${blockingCount} blocking violation(s), ${otherCount} other(s)`);
process.exit(blockingCount > 0 ? 1 : 0);

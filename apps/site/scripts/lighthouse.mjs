// Runs Lighthouse CI on the static export with the site's performance budget.
// Usage: pnpm build && pnpm lighthouse   (set CHROMIUM_PATH to use a preinstalled browser)
// Reports go to .lighthouseci/reports (an artifact in CI), never to public storage.
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { sitePages } from "../content/pages.ts";

const site = fileURLToPath(new URL("../", import.meta.url));
const dir = `${site}.lighthouseci`;
const median = { aggregationMethod: "median-run" };

// Lab budget: simulated mobile throttling, median of three runs per page.
const assertions = {
  "categories:accessibility": ["error", { ...median, minScore: 1 }],
  "categories:seo": ["error", { ...median, minScore: 1 }],
  "categories:best-practices": ["error", { ...median, minScore: 1 }],
  "categories:performance": ["error", { ...median, minScore: 0.9 }],
  "largest-contentful-paint": ["error", { ...median, maxNumericValue: 2500 }],
  "cumulative-layout-shift": ["error", { ...median, maxNumericValue: 0.1 }],
  "total-blocking-time": ["warn", { ...median, maxNumericValue: 200 }],
  "resource-summary:script:size": [
    "error",
    { ...median, maxNumericValue: 170_000 },
  ],
  "resource-summary:total:size": [
    "error",
    { ...median, maxNumericValue: 250_000 },
  ],
};

const config = {
  ci: {
    collect: {
      staticDistDir: `${site}out`,
      url: sitePages.map((path) => `http://localhost${path}`),
      numberOfRuns: 3,
      chromePath: process.env.CHROMIUM_PATH || chromium.executablePath(),
      settings: { chromeFlags: "--headless=new --no-sandbox" },
    },
    assert: { assertions },
    upload: { target: "filesystem", outputDir: `${dir}/reports` },
  },
};

mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/lighthouserc.json`, JSON.stringify(config, null, 2));
// Run the package's own CLI, so this works outside `pnpm` scripts too.
const lhci = createRequire(import.meta.url).resolve("@lhci/cli/src/cli.js");
const result = spawnSync(
  process.execPath,
  [lhci, "autorun", `--config=${dir}/lighthouserc.json`],
  { stdio: "inherit", cwd: site },
);
if (result.error) throw result.error;
process.exit(result.status ?? 1);

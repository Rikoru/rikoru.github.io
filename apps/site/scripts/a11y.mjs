// Serves the static export and runs axe on each page, in light and dark mode.
// Usage: pnpm build && pnpm a11y   (set CHROMIUM_PATH to use a preinstalled browser)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { sitePages } from "../content/pages.ts";

const root = fileURLToPath(new URL("../out/", import.meta.url));
// Every site page, plus the 404 page.
const pages = [...sitePages, "/does-not-exist/"];
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

async function resolveFile(urlPath) {
  const path = join(root, normalize(decodeURIComponent(urlPath)));
  if (!path.startsWith(root)) return null;
  for (const candidate of [path, join(path, "index.html"), `${path}.html`]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {}
  }
  return null;
}

const server = createServer(async (req, res) => {
  const file = await resolveFile(new URL(req.url, "http://x").pathname);
  const status = file ? 200 : 404;
  const body = await readFile(file ?? join(root, "404.html"));
  res.writeHead(status, {
    "content-type":
      types[file ? extname(file) : ".html"] ?? "application/octet-stream",
  });
  res.end(body);
});
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
let failures = 0;
try {
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({ colorScheme });
    const page = await context.newPage();
    for (const path of pages) {
      await page.goto(base + path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      for (const v of violations) {
        failures++;
        console.error(`✗ ${path} (${colorScheme}) ${v.id}: ${v.help}`);
        for (const node of v.nodes)
          console.error(`    ${node.target.join(" ")}`);
      }
      if (!violations.length) console.log(`✓ ${path} (${colorScheme})`);
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failures ? 1 : 0);

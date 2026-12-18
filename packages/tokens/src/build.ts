// Writes src/tokens.css from src/tokens.ts.
// `--check` exits 1 instead of writing when the file is out of date (used in CI).
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { toCss } from "./css.ts";
import { color, scales } from "./tokens.ts";

const target = fileURLToPath(new URL("./tokens.css", import.meta.url));
const css = toCss(color, scales);

if (process.argv.includes("--check")) {
  const current = await readFile(target, "utf8").catch(() => "");
  if (current !== css) {
    console.error(
      "tokens.css is out of date. Run: pnpm --filter @portfolio/tokens build",
    );
    process.exit(1);
  }
  console.log("tokens.css is up to date");
} else {
  await writeFile(target, css);
  console.log(`Wrote ${target}`);
}

// Fails when a component exported from @portfolio/ui is missing a story, a
// docs page, a nav entry or its stories in the docs registry, unless it's
// listed in docsPending. Run by `pnpm test`.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { docsPages, docsPending } from "../content/docs.ts";

const repo = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, repo), "utf8");
const exists = (path: string) => existsSync(fileURLToPath(new URL(path, repo)));

// `export { Text, textVariants } from "./Text";` → Text, when src/Text.tsx exists.
const components = [
  ...read("packages/ui/src/index.ts").matchAll(
    /export \{ ([A-Z]\w*)\b[^}]*\} from "\.\/(\w+)"/g,
  ),
]
  .filter(
    ([, name, file]) => name === file && exists(`packages/ui/src/${file}.tsx`),
  )
  .map(([, name]) => name!);

const registry = read("apps/site/components/docs/registry.ts");
const problems: string[] = [];

for (const name of components) {
  if (!exists(`packages/ui/src/${name}.stories.tsx`))
    problems.push(`${name}: no packages/ui/src/${name}.stories.tsx`);

  const page = docsPages.find((p) => p.component === name);
  if (docsPending.includes(name)) {
    if (page)
      problems.push(`${name}: has a page, so remove it from docsPending`);
    continue;
  }
  if (!page) {
    problems.push(`${name}: no entry in apps/site/content/docs.ts`);
    continue;
  }
  if (!exists(`apps/site/app/docs/${page.slug}/page.mdx`))
    problems.push(`${name}: no apps/site/app/docs/${page.slug}/page.mdx`);
  if (!registry.includes(`@portfolio/ui/stories/${name}"`))
    problems.push(
      `${name}: stories not imported in components/docs/registry.ts`,
    );
}

for (const name of docsPending) {
  if (!components.includes(name))
    problems.push(`${name}: in docsPending but not exported`);
}

if (problems.length) {
  console.error(
    `Docs check failed:\n${problems.map((p) => `  ✗ ${p}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(
  `✓ Docs check: ${components.length} components, ${docsPending.length} pending (${docsPending.join(", ") || "none"})`,
);

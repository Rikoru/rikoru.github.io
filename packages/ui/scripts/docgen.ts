// Writes src/docgen.json: the props each component declares, read from its
// TypeScript types, for the props tables on the docs site.
// Usage: pnpm --filter @portfolio/ui docgen [--check]
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { withCustomConfig } from "react-docgen-typescript";

const root = new URL("../", import.meta.url);
const out = fileURLToPath(new URL("src/docgen.json", root));
// Every component file: src/Button.tsx, not stories, tests or utils.
const components = readdirSync(fileURLToPath(new URL("src/", root)))
  .filter((f) => /^[A-Z]\w*\.tsx$/.test(f))
  .map((f) => f.replace(/\.tsx$/, ""))
  .sort();

const parser = withCustomConfig(fileURLToPath(new URL("tsconfig.json", root)), {
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  savePropValueAsString: true,
  skipChildrenPropWithoutDoc: false,
  // Only props this package declares (variants, `as`, its own props), not
  // the element's native attributes from @types/react.
  propFilter: (prop) =>
    !(prop.parent?.fileName ?? "").includes("node_modules") &&
    !(prop.declarations ?? []).some((d) => d.fileName.includes("node_modules")),
});

// cva's defaults aren't in the types, so read them from the recipe source:
// `defaultVariants: { size: "base", gap: 3 }`.
function defaultVariants(source: string): Record<string, string> {
  const body = /defaultVariants:\s*\{([^}]*)\}/.exec(source)?.[1] ?? "";
  return Object.fromEntries(
    [...body.matchAll(/(\w+):\s*("[^"]*"|[\w.]+)/g)].map((m) => [m[1], m[2]]),
  );
}

export type PropDoc = {
  name: string;
  type: string;
  required: boolean;
  defaultValue: string | null;
  description: string;
};
export type ComponentDoc = { description: string; props: PropDoc[] };

// `3 | 1 | 2 | null` → `1 | 2 | 3`: drop cva's null, sort number unions.
function tidyType(type: string): string {
  const parts = type.split(" | ").filter((t) => t !== "null");
  if (parts.every((t) => /^\d+$/.test(t))) parts.sort((a, b) => +a - +b);
  return parts.join(" | ");
}

const docs: Record<string, ComponentDoc> = {};
for (const name of components) {
  const file = fileURLToPath(new URL(`src/${name}.tsx`, root));
  const defaults = defaultVariants(readFileSync(file, "utf8"));
  const doc = parser.parse(file).find((d) => d.displayName === name);
  if (!doc) throw new Error(`No docgen output for ${name}`);
  docs[name] = {
    description: doc.description,
    props: Object.values(doc.props)
      .map((p) => ({
        name: p.name,
        type: tidyType(p.type.raw ?? p.type.name),
        required: p.required,
        defaultValue: p.defaultValue?.value ?? defaults[p.name] ?? null,
        description: p.description,
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  };
}

const json = `${JSON.stringify(docs, null, 2)}\n`;
if (process.argv.includes("--check")) {
  if (readFileSync(out, "utf8") !== json) {
    console.error(
      "src/docgen.json is out of date. Run: pnpm --filter @portfolio/ui docgen",
    );
    process.exit(1);
  }
} else {
  writeFileSync(out, json);
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { color, motionUsage, scales } from "@portfolio/tokens";
import docgen from "@portfolio/ui/docgen.json";
import type { Root, RootContent } from "mdast";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import { unified } from "unified";
import { docsHref, docsPages, type DocsPage } from "@/content/docs";
import { motionPolicy } from "@/content/motion";
import { profile } from "@/content/profile";
import { toJsx } from "./jsx";
import { storiesByComponent } from "./registry";
import { composeStory } from "./stories";

// Markdown copies of the docs pages, for /llms.txt and /docs/<slug>/index.md.
// They are made from the same MDX as the HTML pages: imports and exports are
// dropped, <Example> becomes a code block and <PropsTable> a Markdown table.

type Jsx = Extract<RootContent, { type: "mdxJsxFlowElement" }>;

const attr = (node: Jsx, name: string) => {
  const found = node.attributes.find(
    (a) => a.type === "mdxJsxAttribute" && a.name === name,
  );
  return typeof found?.value === "string" ? found.value : undefined;
};

const cell = (text: string) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows]
    .map((row) => `| ${row.map(cell).join(" | ")} |`)
    .join("\n");

export function propsTable(component: keyof typeof docgen): string {
  return table(
    ["Prop", "Type", "Default", "Description"],
    docgen[component].props.map((p) => [
      `\`${p.name}\`${p.required ? " (required)" : ""}`,
      `\`${p.type}\``,
      p.defaultValue ? `\`${p.defaultValue}\`` : "",
      p.description,
    ]),
  );
}

// Site-relative links become absolute, so the copy works on its own.
function absoluteLinks(node: {
  type: string;
  url?: string;
  children?: unknown[];
}) {
  if (node.type === "link" && node.url?.startsWith("/")) {
    node.url = new URL(node.url, profile.siteUrl).toString();
  }
  for (const child of node.children ?? []) absoluteLinks(child as typeof node);
}

function transform(tree: Root, page: DocsPage): Root {
  const children: RootContent[] = [];
  for (const node of tree.children) {
    if (node.type === "mdxjsEsm") continue;
    if (node.type === "mdxJsxFlowElement" && node.name === "Example") {
      const stories = page.component && storiesByComponent[page.component];
      const name = attr(node, "name");
      if (!stories || !name)
        throw new Error(`Can't resolve <Example> on /docs/${page.slug}/`);
      const value = toJsx(composeStory(stories, name).render());
      children.push({ type: "code", lang: "tsx", value });
      continue;
    }
    if (node.type === "mdxJsxFlowElement" && node.name === "PropsTable") {
      const of = attr(node, "of") as keyof typeof docgen;
      children.push({ type: "html", value: propsTable(of) });
      continue;
    }
    if (node.type === "mdxJsxFlowElement") {
      throw new Error(`No Markdown for <${node.name}> on /docs/${page.slug}/`);
    }
    absoluteLinks(node);
    children.push(node);
  }
  return { ...tree, children };
}

function tokensMarkdown(page: DocsPage): string {
  const kebab = (s: string) =>
    s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const v = (group: string, key: string) =>
    key ? `--${group}-${kebab(key)}` : `--${group}`;
  const colours = table(
    ["Variable", "Light", "Dark"],
    Object.keys(color.light).map((k) => {
      const key = k as keyof typeof color.light;
      return [`\`${v("color", k)}\``, color.light[key], color.dark[key]];
    }),
  );
  const groups = Object.entries(scales).map(([group, values]) => {
    const usage = (motionUsage as Record<string, Record<string, string>>)[
      group
    ];
    const rows = Object.entries(values).map(([k, val]) => [
      `\`${v(group, k)}\``,
      val,
      ...(usage ? [usage[k] ?? ""] : []),
    ]);
    const head = ["Variable", "Value", ...(usage ? ["Use it for"] : [])];
    return `## ${group}\n\n${table(head, rows)}`;
  });
  return [
    `# ${page.label}`,
    page.description,
    'Components only use these variables, never raw values. Colours follow the system theme; `data-theme="light"` or `"dark"` on any element forces one.',
    `## color\n\n${colours}`,
    ...groups,
    `## Reduced motion\n\n${motionPolicy.map((rule) => `- ${rule}`).join("\n")}`,
  ].join("\n\n");
}

export async function pageMarkdown(page: DocsPage): Promise<string> {
  const url = new URL(docsHref(page.slug), profile.siteUrl).toString();
  let body: string;
  if (page.slug === "tokens") {
    body = tokensMarkdown(page);
  } else {
    // Next builds from apps/site, so the page sources are under ./app.
    const file = join(process.cwd(), "app/docs", page.slug, "page.mdx");
    const processor = unified()
      .use(remarkParse)
      .use(remarkMdx)
      .use(remarkGfm)
      .use(remarkStringify, { bullet: "-", fences: true });
    const tree = processor.parse(await readFile(file, "utf8"));
    body = processor.stringify(transform(tree, page)).trim();
  }
  return `${body}\n\nHTML version: ${url}\n`;
}

export function llmsTxt(): string {
  const base = profile.siteUrl.replace(/\/$/, "");
  const link = (p: DocsPage) =>
    `- [${p.label}](${base}${docsHref(p.slug)}index.md): ${p.description}`;
  return `# ${profile.name}

> ${profile.name} is a senior frontend engineer focused on design systems and React. This site is built with @portfolio/ui, her small React design system: typed tokens, CSS Modules, cva recipes, and tests for behaviour, accessibility and visual changes.

The docs below are Markdown copies of the pages at ${base}/docs/. Examples are the components' Storybook stories written out as JSX, and props tables are generated from the TypeScript types.

## Docs

${docsPages.map(link).join("\n")}

## Optional

- [Storybook](${base}/storybook/): every component state, light and dark
- [Source](https://github.com/Rikoru/rikoru.github.io): the site, tokens and components
`;
}

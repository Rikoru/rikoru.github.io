import type { ColorTheme } from "./tokens.ts";

type Group = Record<string | number, string>;

/** `accentSoft` → `accent-soft`. */
export function kebab(key: string): string {
  return key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}

/** Custom property name for a token: `("color", "accentSoft")` → `--color-accent-soft`. */
export function varName(group: string, key: string | number): string {
  const suffix = kebab(String(key));
  return suffix ? `--${group}-${suffix}` : `--${group}`;
}

function declarations(groups: Record<string, Group>, indent: string): string {
  return Object.entries(groups)
    .flatMap(([group, values]) =>
      Object.entries(values).map(
        ([key, value]) => `${indent}${varName(group, key)}: ${value};`,
      ),
    )
    .join("\n");
}

const HEADER = `/* Generated from src/tokens.ts by src/build.ts. Do not edit by hand. */`;

/**
 * Builds the tokens stylesheet. The theme follows the OS setting unless a
 * `data-theme="light" | "dark"` attribute on an ancestor overrides it.
 */
export function toCss(
  color: Record<"light" | "dark", ColorTheme>,
  scales: Record<string, Group>,
): string {
  const light = declarations({ color: color.light }, "  ");
  const dark = declarations({ color: color.dark }, "  ");
  const darkNested = declarations({ color: color.dark }, "    ");

  return `${HEADER}

:root {
${declarations(scales, "  ")}
}

:root,
[data-theme="light"] {
  color-scheme: light;
${light}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${darkNested}
  }
}

[data-theme="dark"] {
  color-scheme: dark;
${dark}
}
`;
}

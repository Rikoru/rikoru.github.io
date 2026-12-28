import postcss, { type AtRule, type Declaration, type Node } from "postcss";

// The reduced-motion policy (CONTRIBUTING.md › Motion), as code:
// 1. Durations and easings come from tokens, never raw values.
// 2. Transitions that only change colour, opacity, underline, outline or
//    shadow are fine for everyone.
// 3. Anything else that animates (movement, size, `all`, keyframes) sits
//    inside `@media (prefers-reduced-motion: no-preference)`.

const STILL = new Set([
  "color",
  "background-color",
  "border-color",
  "outline-color",
  "text-decoration-color",
  "text-decoration-thickness",
  "opacity",
  "box-shadow",
]);
const TIME = /(?<![\w-])\d*\.?\d+m?s\b/;
const EASING =
  /\b(?:cubic-bezier|steps)\(|\b(?:ease|ease-in|ease-out|ease-in-out|linear)\b/;
const MOTION_PROPS = /^(?:transition|animation)(?:-|$)/;

export interface Violation {
  line: number;
  message: string;
}

function insideNoPreference(decl: Declaration): boolean {
  for (let node: Node | undefined = decl.parent; node; node = node.parent) {
    if (
      node.type === "atrule" &&
      (node as AtRule).name === "media" &&
      /prefers-reduced-motion:\s*no-preference/.test((node as AtRule).params)
    )
      return true;
  }
  return false;
}

// `color var(--duration-fast) var(--easing-standard), opacity …` → [color, opacity]
function transitionedProperties(decl: Declaration): string[] {
  const parts = postcss.list.comma(decl.value);
  if (decl.prop === "transition-property") return parts;
  return parts.map((part) => postcss.list.space(part)[0] ?? "all");
}

export function checkMotion(css: string): Violation[] {
  const violations: Violation[] = [];
  postcss.parse(css).walkDecls((decl) => {
    if (!MOTION_PROPS.test(decl.prop)) return;
    const line = decl.source?.start?.line ?? 0;
    const value = decl.value.replace(/var\([^)]*\)/g, "");

    if (TIME.test(value))
      violations.push({
        line,
        message: `raw duration in \`${decl.toString()}\`; use var(--duration-*)`,
      });
    if (EASING.test(value))
      violations.push({
        line,
        message: `raw easing in \`${decl.toString()}\`; use var(--easing-*)`,
      });

    if (insideNoPreference(decl)) return;
    if (decl.prop.startsWith("animation")) {
      violations.push({
        line,
        message: `\`${decl.prop}\` outside @media (prefers-reduced-motion: no-preference)`,
      });
      return;
    }
    if (decl.prop === "transition" || decl.prop === "transition-property") {
      const moving = transitionedProperties(decl).filter((p) => !STILL.has(p));
      if (moving.length)
        violations.push({
          line,
          message: `transition of ${moving.join(", ")} outside @media (prefers-reduced-motion: no-preference)`,
        });
    }
  });
  return violations;
}

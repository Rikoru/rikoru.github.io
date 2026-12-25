import * as ui from "@portfolio/ui";
import { isValidElement, type ReactNode } from "react";

// Turns a rendered story back into the JSX that makes it, for the code
// block under each example. Components from @portfolio/ui keep their names;
// helper components defined in a story file are expanded into what they
// render, so the snippet only shows real API.
const uiNames = new Map<unknown, string>(
  Object.entries(ui).map(([name, value]) => [value, name]),
);

function attribute(name: string, value: unknown): string | null {
  if (value === undefined || value === false || typeof value === "function")
    return null;
  if (value === true) return name;
  if (typeof value === "string") return `${name}=${JSON.stringify(value)}`;
  if (isValidElement(value)) return null;
  if (value && typeof value === "object") {
    const entries = Object.entries(value).map(
      ([k, v]) =>
        `${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${JSON.stringify(v)}`,
    );
    return `${name}={{ ${entries.join(", ")} }}`;
  }
  return `${name}={${JSON.stringify(value)}}`;
}

export function toJsx(node: ReactNode, depth = 0): string {
  const pad = "  ".repeat(depth);
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number")
    return `${pad}${String(node)}`;
  if (Array.isArray(node))
    return mergeText(node)
      .map((child) => toJsx(child, depth))
      .filter(Boolean)
      .join("\n");
  if (!isValidElement(node)) return "";

  const { type } = node;
  const props = node.props as Record<string, unknown>;

  if (typeof type === "function" && !uiNames.has(type)) {
    return toJsx((type as (p: object) => ReactNode)(props), depth);
  }
  if (typeof type === "symbol")
    return toJsx(props.children as ReactNode, depth);

  const name =
    typeof type === "string" ? type : (uiNames.get(type) ?? "Component");
  // Inline styles on plain elements are story scaffolding (demo boxes),
  // not component API, so they'd only add noise.
  const attrs = Object.entries(props)
    .filter(([key]) => key !== "children")
    .filter(([key]) => !(key === "style" && typeof type === "string"))
    .map(([key, value]) =>
      key === "as" && typeof value !== "string"
        ? `as={${uiNames.get(value) ?? "Component"}}`
        : attribute(key, value),
    )
    .filter(Boolean);
  const open = [name, ...attrs].join(" ");
  const children = toJsx(props.children as ReactNode, depth + 1);
  if (!children) return `${pad}<${open} />`;
  if (!children.includes("\n") && children.length + open.length < 70) {
    return `${pad}<${open}>${children.trim()}</${name}>`;
  }
  return `${pad}<${open}>\n${children}\n${pad}</${name}>`;
}

// Adjacent strings and numbers ("sm", ": ", "Design…") read as one line.
function mergeText(nodes: ReactNode[]): ReactNode[] {
  const out: ReactNode[] = [];
  for (const node of nodes.flat(Infinity as 1)) {
    const last = out[out.length - 1];
    const isText = typeof node === "string" || typeof node === "number";
    if (isText && (typeof last === "string" || typeof last === "number")) {
      out[out.length - 1] = `${last}${node}`;
    } else {
      out.push(isText ? String(node) : node);
    }
  }
  return out;
}

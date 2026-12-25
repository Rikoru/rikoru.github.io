import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import docs from "./docgen.json";

describe("docgen.json", () => {
  it("is in sync with the component types", () => {
    // Vitest runs from packages/ui.
    const script = resolve(process.cwd(), "scripts/docgen.ts");
    expect(() =>
      execFileSync(process.execPath, [script, "--check"], { stdio: "pipe" }),
    ).not.toThrow();
  });

  it("lists only props the package declares", () => {
    const names = docs.Link.props.map((p) => p.name);
    expect(names).toEqual(["as", "children", "external", "tone", "underline"]);
    expect(docs.Text.props.find((p) => p.name === "size")?.defaultValue).toBe(
      '"base"',
    );
  });
});

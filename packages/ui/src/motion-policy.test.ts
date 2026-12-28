import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { checkMotion } from "../test/motion-policy";

// Vitest runs from packages/ui.
const src = resolve(process.cwd(), "src");
const modules = readdirSync(src).filter((f) => f.endsWith(".module.css"));

describe("reduced-motion policy", () => {
  it.each(modules)("%s follows it", (file) => {
    const violations = checkMotion(readFileSync(resolve(src, file), "utf8"));
    expect(violations.map((v) => `${file}:${v.line} ${v.message}`)).toEqual([]);
  });

  it("allows colour transitions anywhere, with tokens", () => {
    expect(
      checkMotion(
        `.a { transition: color var(--duration-fast) var(--easing-standard), opacity var(--duration-normal); }`,
      ),
    ).toEqual([]);
  });

  it("allows movement inside the no-preference query", () => {
    expect(
      checkMotion(`@media (prefers-reduced-motion: no-preference) {
        .a { transition: transform var(--duration-slow) var(--easing-enter); }
        .b { animation: spin var(--duration-slow) var(--easing-standard) infinite; }
      }`),
    ).toEqual([]);
  });

  it("flags movement, `all` and keyframes outside the query", () => {
    const messages = checkMotion(`
      .a { transition: transform var(--duration-slow) var(--easing-enter); }
      .b { transition: all var(--duration-fast); }
      .c { animation-name: spin; }
    `).map((v) => v.message);
    expect(messages).toEqual([
      expect.stringContaining("transition of transform"),
      expect.stringContaining("transition of all"),
      expect.stringContaining("`animation-name` outside"),
    ]);
  });

  it("flags raw durations and easings", () => {
    const messages = checkMotion(
      `.a { transition: color 150ms ease-out; } .b { transition-duration: 0.2s; }`,
    ).map((v) => v.message);
    expect(messages).toEqual([
      expect.stringContaining("raw duration"),
      expect.stringContaining("raw easing"),
      expect.stringContaining("raw duration"),
    ]);
  });
});

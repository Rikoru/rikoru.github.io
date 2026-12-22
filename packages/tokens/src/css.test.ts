import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { kebab, toCss, varName } from "./css.ts";
import { vars } from "./index.ts";
import { color, scales } from "./tokens.ts";

describe("varName", () => {
  it("kebab-cases camelCase keys", () => {
    assert.equal(kebab("accentSoft"), "accent-soft");
    assert.equal(varName("color", "accentSoft"), "--color-accent-soft");
  });

  it("handles numeric keys and an empty key", () => {
    assert.equal(varName("space", 3), "--space-3");
    assert.equal(varName("content-width", ""), "--content-width");
  });
});

describe("toCss", () => {
  const css = toCss(color, scales);

  it("defines every scale token on :root", () => {
    for (const [group, values] of Object.entries(scales)) {
      for (const [key, value] of Object.entries(values)) {
        assert.ok(
          css.includes(`${varName(group, key)}: ${value};`),
          `missing ${varName(group, key)}`,
        );
      }
    }
  });

  it("emits light, OS-dark and forced-dark color blocks", () => {
    assert.match(css, /:root,\n\[data-theme="light"\] \{/);
    assert.match(css, /:root:not\(\[data-theme="light"\]\)/);
    assert.match(css, /\[data-theme="dark"\] \{/);
    assert.equal(css.split(`--color-bg: ${color.dark.bg};`).length - 1, 2);
    assert.equal(css.split(`--color-bg: ${color.light.bg};`).length - 1, 1);
  });

  it("gives both themes the same color keys", () => {
    assert.deepEqual(Object.keys(color.dark), Object.keys(color.light));
  });

  it("matches the committed tokens.css", async () => {
    const committed = await readFile(
      new URL("./tokens.css", import.meta.url),
      "utf8",
    );
    assert.equal(committed, css, "run `pnpm --filter @portfolio/tokens build`");
  });
});

describe("vars", () => {
  it("references custom properties", () => {
    assert.equal(vars.color.accentSoft, "var(--color-accent-soft)");
    assert.equal(vars.space[3], "var(--space-3)");
  });
});

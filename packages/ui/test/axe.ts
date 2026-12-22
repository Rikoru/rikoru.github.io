import axe from "axe-core";

/**
 * `await expect(container).toHaveNoAxeViolations()`
 *
 * Runs axe-core's WCAG 2.1 A/AA rules against a rendered element. Colour
 * contrast is skipped because jsdom doesn't compute styles; `pnpm a11y`
 * covers it in a real browser.
 */
export async function toHaveNoAxeViolations(received: Element) {
  const { violations } = await axe.run(received, {
    runOnly: {
      type: "tag",
      values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
    },
    rules: { "color-contrast": { enabled: false } },
  });

  return {
    pass: violations.length === 0,
    message: () =>
      violations.length === 0
        ? "Expected axe violations, found none"
        : violations
            .map(
              (v) =>
                `${v.id}: ${v.help}\n${v.nodes.map((n) => `  ${n.target.join(" ")}`).join("\n")}`,
            )
            .join("\n\n"),
  };
}

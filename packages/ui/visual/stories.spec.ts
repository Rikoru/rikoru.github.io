import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// One test per story, read from the built Storybook's index.
type Entry = { id: string; type: "story" | "docs" };
const index = JSON.parse(
  readFileSync(
    new URL("../storybook-static/index.json", import.meta.url),
    "utf8",
  ),
) as { entries: Record<string, Entry> };
const stories = Object.values(index.entries).filter((e) => e.type === "story");

// States a static render can't show. The key is the story id.
const interactions: Record<string, (page: Page) => Promise<void>> = {
  // The story's play function tabs to the link.
  "components-link--focused": (page) =>
    expect(page.locator("#storybook-root a:focus-visible")).toBeVisible(),
};
const hovers: Record<string, string> = {
  "components-link--underline-on-hover": "#storybook-root a",
  "components-link--default": "#storybook-root a",
};

for (const { id } of stories) {
  test(id, async ({ page }) => {
    // a11y.manual stops the Storybook a11y addon's own axe run, which would
    // race with ours ("Axe is already running").
    await page.goto(
      `/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`,
    );
    await expect(page.locator("#storybook-root > *").first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await interactions[id]?.(page);

    const { violations } = await new AxeBuilder({ page })
      .include("#storybook-root")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      violations.map(
        (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`,
      ),
    ).toEqual([]);

    await expect(page).toHaveScreenshot(`${id}.png`, { fullPage: true });

    const hover = hovers[id];
    if (hover) {
      await page.locator(hover).hover();
      await expect(page).toHaveScreenshot(`${id}--hover.png`, {
        fullPage: true,
      });
    }
  });
}

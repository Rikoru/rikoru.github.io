import { defineConfig, devices } from "@playwright/test";

// Screenshots are only comparable when they come from the same browser build
// and fonts, so baselines are made in the pinned Playwright Docker image
// (see visual/docker.sh), never on a laptop.
const port = 6007;

export default defineConfig({
  testDir: ".",
  outputDir: "./test-results",
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI
    ? [["list"], ["html", { outputFolder: "./report", open: "never" }]]
    : [["list"]],
  expect: {
    toHaveScreenshot: { animations: "disabled", caret: "hide", scale: "css" },
  },
  use: {
    ...devices["Desktop Chrome"],
    baseURL: `http://localhost:${port}`,
    viewport: { width: 800, height: 200 },
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: "light", use: { colorScheme: "light" } },
    { name: "dark", use: { colorScheme: "dark" } },
  ],
  webServer: {
    command: "node serve.mjs",
    url: `http://localhost:${port}/index.json`,
    env: { PORT: String(port) },
    reuseExistingServer: !process.env.CI,
  },
});

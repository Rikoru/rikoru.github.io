import type { StorybookConfig } from "@storybook/react-vite";

// Storybook is the workbench for checking component states. The canonical
// docs live on the site, so autodocs stay off here.
const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.stories.tsx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-a11y"],
  core: { disableTelemetry: true },
};

export default config;

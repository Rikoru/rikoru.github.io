import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import storybook from "eslint-plugin-storybook";

// Same rules as apps/site; this package has no Next pages directory.
const config = [
  { ignores: ["storybook-static/"] },
  ...nextVitals,
  ...nextTs,
  ...storybook.configs["flat/recommended"],
  {
    settings: { react: { version: "19" } },
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
];

export default config;

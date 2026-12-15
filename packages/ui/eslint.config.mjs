import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Same rules as apps/site; this package has no Next pages directory.
const config = [
  ...nextVitals,
  ...nextTs,
  {
    settings: { react: { version: "19" } },
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
];

export default config;

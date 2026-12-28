// Every page of the site, for the sitemap, `pnpm a11y` and Lighthouse, so a
// new page can't be left out of one of them. Storybook is a separate app.
import { docsHref, docsPages } from "./docs.ts";

export const sitePages: string[] = [
  "/",
  ...docsPages.map((page) => docsHref(page.slug)),
  "/etc/",
];

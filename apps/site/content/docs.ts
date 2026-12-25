// Docs pages, in nav order. Each one is also listed in /llms.txt and has a
// Markdown copy at /docs/<slug>/index.md. Add a component here when its
// page lands, and import its stories in components/docs/registry.ts.
export interface DocsPage {
  slug: string;
  label: string;
  description: string;
  /** The @portfolio/ui component the page documents. */
  component?: string;
}

export const docsPages: DocsPage[] = [
  {
    slug: "",
    label: "Overview",
    description: "What @portfolio/ui is and how these docs are made.",
  },
  {
    slug: "tokens",
    label: "Tokens",
    description:
      "Colour themes, spacing, type, radius, shadow and motion tokens as CSS custom properties.",
  },
  {
    slug: "text",
    label: "Text",
    component: "Text",
    description:
      "Typography primitive: semantic element via `as`, look via size, weight, tone and leading.",
  },
  {
    slug: "stack",
    label: "Stack",
    component: "Stack",
    description:
      "Layout primitive: a flex column or row with gaps from the spacing tokens.",
  },
];

// Components exported from @portfolio/ui that don't have a page yet.
// The docs check fails for any other component without one.
export const docsPending = [
  "Link", // task 4.5
];

export const docsHref = (slug: string) => (slug ? `/docs/${slug}/` : "/docs/");
export const markdownHref = (slug: string) => `${docsHref(slug)}index.md`;

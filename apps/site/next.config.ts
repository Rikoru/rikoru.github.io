import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages is static hosting: render every route to HTML at build time.
  output: "export",
  // Emit /about/index.html so Pages serves clean URLs without rewrites.
  trailingSlash: true,
  // The default image loader needs a server.
  images: { unoptimized: true },
  // Workspace packages ship TypeScript source.
  transpilePackages: ["@portfolio/ui", "@portfolio/tokens"],
  // Docs pages are written in MDX (app/docs/**/page.mdx).
  pageExtensions: ["ts", "tsx", "mdx"],
};

// Plugins are passed by name so they work with Turbopack.
const withMDX = createMDX({ options: { remarkPlugins: ["remark-gfm"] } });

export default withMDX(nextConfig);

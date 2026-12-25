import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/docs/",
    "/docs/tokens/",
    "/docs/text/",
    "/docs/stack/",
    "/etc/",
  ].map((path) => ({
    url: new URL(path, profile.siteUrl).toString(),
  }));
}

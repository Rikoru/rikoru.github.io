import type { MetadataRoute } from "next";
import { sitePages } from "@/content/pages";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map((path) => ({
    url: new URL(path, profile.siteUrl).toString(),
  }));
}

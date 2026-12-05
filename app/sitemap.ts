import type { MetadataRoute } from "next";
import { pagePath, publicPages } from "./lib/public-routes";
import { siteOrigin } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return (["en", "hi"] as const).flatMap((lang) =>
    publicPages.map((page) => ({ url: new URL(pagePath(lang, page), siteOrigin).href })),
  );
}

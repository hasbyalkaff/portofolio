import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * sitemap.xml. Ref: docs/architecture.md §8.2
 *
 * One entry, because the site is one route (ADR-001). The anchor sections
 * are deliberately NOT listed: `#about` and `#contact` are the same document
 * to a crawler, and submitting them as separate URLs asks the index to treat
 * fragments as pages, which it will not do.
 *
 * lastModified is the build time, which is accurate for a statically
 * prerendered page: the content genuinely cannot change between deploys.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

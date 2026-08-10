import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * robots.txt. Ref: docs/architecture.md §8.2
 *
 * Preview deployments are disallowed outright. Vercel gives every branch push
 * its own indexable URL, and architecture.md §14 does not cover the resulting
 * duplicate-content risk: without this, a preview of an unfinished section can
 * be crawled and can outrank the real page for a name search. Canonical tags
 * point at production and mitigate it, but the cheap fix is not serving the
 * preview to crawlers at all.
 *
 * VERCEL_ENV is "production" | "preview" | "development" and is set at build
 * time, which is when this file is evaluated for the static route.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === "production";

  if (!isProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

import type { MetadataRoute } from "next";

/**
 * robots.txt (Phase 6, spec s6.13). The sitemap URL is announced so
 * crawlers pick it up without a search-console submission.
 */
const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}

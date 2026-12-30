import type { MetadataRoute } from "next";
import { getArticleIndex, getProjectIndex } from "@/lib/content/registry";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "monthly"),
    page("/work", 0.9, "monthly"),
    page("/journal", 0.8, "weekly"),
    page("/capabilities", 0.7, "yearly"),
    page("/about", 0.7, "monthly"),
    page("/resume", 0.8, "monthly"),
    page("/contact", 0.6, "yearly"),
    ...getProjectIndex().map((p) => page(`/work/${p.slug}`, 0.8, "monthly" as const)),
    ...getArticleIndex().map((a) => ({ url: `${siteUrl}/journal/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}

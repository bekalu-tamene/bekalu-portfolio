import type { MetadataRoute } from "next";

/**
 * Sitemap (Phase 6, spec s6.12). Generated at build time from the
 * same content registry that renders the pages -- a new project or
 * article appears here automatically, with zero manual edits.
 */
import { getAllProjects, getAllArticles } from "@/lib/content/registry";

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    getAllProjects(),
    getAllArticles(),
  ]);
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_ORIGIN}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_ORIGIN}/work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_ORIGIN}/capabilities`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_ORIGIN}/journal`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_ORIGIN}/about`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_ORIGIN}/resume`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_ORIGIN}/contact`, lastModified, changeFrequency: "yearly", priority: 0.6 },
  ];

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_ORIGIN}/work/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_ORIGIN}/journal/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages, ...articlePages];
}

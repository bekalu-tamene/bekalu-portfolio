/**
 * RSS feed (Phase 6, spec s6.14) -- built at request time from the
 * content registry, so every published article is included
 * automatically. Route: /feed.xml
 *
 * XML is assembled with string building, not a template engine:
 * the feed is small, the shape is fixed, and every interpolated
 * value passes through an XML-escaping helper -- the classic
 * XML-injection footgun (spec s41: treat all content as data).
 */
import { getAllArticles } from "@/lib/content/registry";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const articles = await getAllArticles();

  const items = articles
    .map(
      (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${SITE_ORIGIN}/journal/${a.slug}</link>
      <guid>${SITE_ORIGIN}/journal/${a.slug}</guid>
      <pubDate>${new Date(a.date).toUTCString()}</pubDate>
      <description>${escapeXml(a.summary)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.name)} -- Engineering Journal</title>
    <link>${SITE_ORIGIN}/journal</link>
    <description>${escapeXml(site.tagline)} Journal of an AI engineer: agentic AI, intelligent systems, automation.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
    },
  });
}

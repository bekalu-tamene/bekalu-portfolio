import { getArticleIndex } from "@/lib/content/registry";
import { site, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

function escape(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** RSS 2.0 feed of the journal. */
export async function GET() {
  const articles = getArticleIndex();
  const items = articles
    .map(
      (a) => `    <item>
      <title>${escape(a.title)}</title>
      <link>${siteUrl}/journal/${a.slug}</link>
      <guid isPermaLink="true">${siteUrl}/journal/${a.slug}</guid>
      <pubDate>${new Date(`${a.date}T09:00:00+03:00`).toUTCString()}</pubDate>
      <description>${escape(a.summary)}</description>
      ${a.tags.map((t) => `<category>${escape(t)}</category>`).join("\n      ")}
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${site.name} · Journal`)}</title>
    <link>${siteUrl}/journal</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>${escape(site.statement)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

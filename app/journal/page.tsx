import type { Metadata } from "next";
import { getAllArticles } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";
import { ArticleRow } from "@/components/journal/article-row";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Engineering notes on intelligent systems, agentic AI, and automation by Bekalu Tamene.",
};

export default async function JournalIndexPage() {
  const articles = await getAllArticles();

  return (
    <PageShell
      eyebrow="Engineering Journal"
      title="Notes from the build"
      lede="Field notes on designing intelligent systems: what worked, what failed, and the reasoning in between."
    >
      <ul>
        {articles.map((article, index) => (
          <ArticleRow
            key={article.slug}
            index={index}
            slug={article.slug}
            title={article.title}
            summary={article.summary}
            date={article.date}
            readingTime={article.readingTime}
            tags={article.tags}
          />
        ))}
      </ul>
    </PageShell>
  );
}

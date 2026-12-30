import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllArticles, getArticle, getRawBody, headingsOf } from "@/lib/content/registry";
import { TableOfContents } from "@/components/ui/toc";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { Figure } from "@/components/content/mdx-components";
import { AppLink } from "@/components/ui/app-link";
import { CopyButton } from "@/components/ui/copy-button";
import { shortDate } from "@/lib/format";
import { ArrowRight, GitHub, LinkedIn } from "@/components/ui/icons";
import { site, siteUrl, contactChannels } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      publishedTime: article.date,
      authors: [site.name],
      tags: article.tags,
      images: [{ url: "/icons/og/journal.png", width: 1200, height: 630, alt: `${article.title} · journal` }],
    },
    twitter: { card: "summary_large_image", title: article.title, images: ["/icons/og/journal.png"] },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const all = await getAllArticles();
  const i = all.findIndex((a) => a.slug === slug);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i < all.length - 1 ? all[i + 1] : null;

  const body = getRawBody("journal", slug);
  const headings = body ? headingsOf(body) : [];
  const github = contactChannels.find((c) => c.key === "github");
  const linkedin = contactChannels.find((c) => c.key === "linkedin");

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    dateModified: article.date,
    keywords: article.tags.join(", "),
    author: { "@type": "Person", name: site.name, url: siteUrl },
    mainEntityOfPage: `${siteUrl}/journal/${article.slug}`,
  };

  return (
    <main id="main" tabIndex={-1} className="page-pad relative">
      <ReadingProgress />
      <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="kicker flex items-center gap-2 pt-2">
          <AppLink href="/" className="u-link">
            Home
          </AppLink>
          <span aria-hidden="true" className="text-ink-faint">
            /
          </span>
          <AppLink href="/journal" className="u-link">
            Journal
          </AppLink>
        </nav>


        <div className="mt-12 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,50rem)_13rem]">
          <aside className="order-2 no-print lg:order-1">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
            </div>
          </aside>

          <article className="order-1 min-w-0 lg:order-2">
            <header className="pt-10 sm:pt-14">
          <p className="kicker flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={article.date}>{shortDate(article.date)}</time>
            <span className="text-ink-faint">·</span>
            <span>{article.readingTime} min read</span>
            <span className="text-ink-faint">·</span>
            <span className="text-ink-soft">{article.tags.join(", ")}</span>
          </p>
          <h1 className="display mt-5 text-[2.4rem] text-ink sm:text-5xl lg:text-[3.6rem]">{article.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft md:text-xl">{article.summary}</p>
        </header>
            {article.cover ? <Figure src={article.cover} alt="" className="mt-8" /> : null}
            <div className="prose">{article.body}</div>

            <footer className="mt-14 border-t border-line pt-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <Image
                  src="/images/portrait.jpg"
                  alt={`Portrait of ${site.name}`}
                  width={56}
                  height={56}
                  className="rounded-2xl object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold text-ink">Written by {site.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {site.role} · {site.specialization}. {site.availability}.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {github ? (
                  <a href={github.href} target="_blank" rel="noopener noreferrer" className="chip">
                    <GitHub style={{ fontSize: "0.95rem" }} /> GitHub
                  </a>
                ) : null}
                {linkedin ? (
                  <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="chip">
                    <LinkedIn style={{ fontSize: "0.95rem" }} /> LinkedIn
                  </a>
                ) : null}
                <CopyButton text={`${siteUrl}/journal/${article.slug}`} label="Copy link" />
              </div>
            </footer>

            <nav aria-label="Article navigation" className="mt-10 grid gap-4 sm:grid-cols-2">
              {prev ? <NavCard href={`/journal/${prev.slug}`} label="Older" title={prev.title} /> : <span aria-hidden="true" />}
              {next ? <NavCard href={`/journal/${next.slug}`} label="Newer" title={next.title} align="end" /> : null}
            </nav>
            <p className="mt-8">
              <AppLink href="/journal" className="u-link text-ink-soft hover:text-ink">
                ← All writing
              </AppLink>
            </p>
          </article>
          <div className="no-print hidden xl:block lg:order-3" />
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
    </main>
  );
}

function NavCard({ href, label, title, align }: { href: string; label: string; title: string; align?: "end" }) {
  return (
    <AppLink
      href={href}
      className={`group rounded-[var(--r-lg)] border border-line bg-surface p-5 transition-colors hover:border-line-strong ${align === "end" ? "sm:text-end" : ""}`}
    >
      <span className="kicker flex items-center gap-2 text-ink-faint">
        {label}
        <ArrowRight className={`text-[0.9em] ${align === "end" ? "rotate-180" : ""}`} />
      </span>
      <span className="display mt-2 block text-xl text-ink transition-colors group-hover:text-accent-text">{title}</span>
    </AppLink>
  );
}

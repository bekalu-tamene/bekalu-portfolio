import type { Metadata } from "next";
import { getProjectIndex, getArticleIndex, type ArticleIndex } from "@/lib/content/registry";
import { Hero } from "@/components/home/hero";
import {
  WorkHeader,
  SelectedWorkCard,
  WORK_SPANS,
  ProofStrip,
  PracticeAreas,
  GraphExhibit,
  Approach,
  JournalPreview,
  AboutTeaser,
  Contribute,
  ContactCta,
} from "@/components/home/sections";
import { ExperimentRow } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description: site.searchDescription,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [projects, articles] = await Promise.all([getProjectIndex(), getArticleIndex()]);
  const flagship = projects.filter((p) => p.tier === "flagship");
  const experiments = projects.filter((p) => p.tier === "experiment");
  // the two published journal notes, newest first
  const recent: ArticleIndex[] = articles.slice(0, 2);

  const workListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected work by Bekalu Tamene",
    itemListElement: flagship.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"}/work/${p.slug}`,
    })),
  };

  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero />

        <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
          {/* 01 · Selected work — immediately after the hero */}
          <section aria-labelledby="work-title" className="mt-16 sm:mt-20">
            <Reveal>
              <WorkHeader />
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
              {flagship.map((project, i) => (
                <SelectedWorkCard key={project.slug} project={project} span={WORK_SPANS[i] ?? ""} i={i} />
              ))}
            </div>
            {experiments.length > 0 ? (
              <Reveal className="mt-14">
                <p className="kicker mb-4 text-ink-faint">More experiments</p>
                <div className="flex flex-col gap-3">
                  {experiments.map((project) => (
                    <ExperimentRow key={project.slug} project={project} />
                  ))}
                </div>
              </Reveal>
            ) : null}
          </section>

          <ProofStrip />
          <PracticeAreas />
        </div>

        <GraphExhibit />

        <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
          <Approach />
          <JournalPreview articles={recent} />
          <AboutTeaser />
          <Contribute />
        </div>
        <ContactCta />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workListLd) }} />
    </>
  );
}

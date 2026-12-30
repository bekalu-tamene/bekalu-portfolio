import type { Metadata } from "next";
import { getProjectIndex, getArticleIndex } from "@/lib/content/registry";
import { Hero } from "@/components/home/hero";
import {
  GraphExhibit,
  PracticeAreas,
  ProofStrip,
  Approach,
  JournalPreview,
  AboutTeaser,
  ContactCta,
} from "@/components/home/sections";
import { ProjectCard, ExperimentRow } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description: site.statement + " " + site.intro,
  alternates: { canonical: "/" },
};

/** Card spans: a staggered 7/5 · 5/7 rhythm on desktop instead of a flat grid. */
const SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

export default async function HomePage() {
  const [projects, articles] = await Promise.all([getProjectIndex(), getArticleIndex()]);
  const flagship = projects.filter((p) => p.tier === "flagship");
  const experiments = projects.filter((p) => p.tier === "experiment");
  const recent = articles.slice(0, 3);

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
        <GraphExhibit />

        <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
          {/* 01 · Selected work */}
          <section aria-labelledby="work-title" className="mt-20 sm:mt-28">
            <Reveal>
              <header className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-3xl">
                  <p className="kicker">
                    <span className="text-accent-text">01</span>
                    <span className="mx-2 text-ink-faint">·</span>
                    Selected work
                  </p>
                  <h2 id="work-title" className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">
                    Systems designed <span className="accent-word">and</span> shipped.
                  </h2>
                  <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">
                    Four flagship systems, each built end to end: problem, architecture, evaluation and the
                    decisions in between. Click one: the cover follows you into the case study.
                  </p>
                </div>
              </header>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
              {flagship.map((project, i) => (
                <Reveal key={project.slug} delay={i % 2} className={`h-full ${SPANS[i] ?? "lg:col-span-6"}`}>
                  <ProjectCard
                    project={project}
                    sizes={i % 2 === 0 ? "(min-width: 1024px) 56vw, (min-width: 768px) 46vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 768px) 46vw, 100vw"}
                    eager={i < 2}
                  />
                </Reveal>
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

          <PracticeAreas />
          <ProofStrip />
          <Approach />
          <JournalPreview articles={recent} />
          <AboutTeaser />
        </div>
        <ContactCta />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workListLd) }} />
    </>
  );
}

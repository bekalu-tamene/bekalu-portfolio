import type { Metadata } from "next";
import { getProjectIndex, tagCounts } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";
import { TagFilter } from "@/components/ui/tag-filter";
import { ProjectCard, ExperimentRow } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: `AI-powered systems and software products designed, built and deployed by ${site.name}: agentic AI, LLM applications, knowledge retrieval and intelligent automation, each with architecture, tests and engineering decisions.`,
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  const projects = getProjectIndex();
  const counts = tagCounts(projects);
  const tags = Object.keys(counts).sort();
  const flagship = projects.filter((p) => p.tier === "flagship");
  const experiments = projects.filter((p) => p.tier === "experiment");

  return (
    <PageShell
      eyebrow="Work"
      title={
        <>
          Intelligent systems, <span className="accent-word">engineered</span> and deployed.
        </>
      }
      lede={
        <span className="block">
          <span className="mb-4 block">
            A selection of AI-powered systems and software products I&apos;ve designed, built, and deployed. My work
            spans agentic AI, LLM applications, knowledge retrieval, intelligent automation, and full-stack
            engineering.
          </span>
          <span className="block">
            Each case study explores the problem, system architecture, implementation, testing, and key engineering
            decisions behind the product. Source code and supporting technical details are available so you can
            examine the engineering beyond the demonstrations.
          </span>
        </span>
      }
    >
      <TagFilter tags={tags} counts={counts} label="Filter projects by topic">
        <div data-filter-root className="mt-10 grid gap-6 md:grid-cols-2">
          {flagship.map((project, i) => (
            <Reveal key={project.slug} delay={i % 2} className="h-full" as="div">
              <div data-tags={project.tags.join(" ")} className="h-full">
                <ProjectCard project={project} sizes="(min-width: 768px) 46vw, 100vw" eager={i < 2} />
              </div>
            </Reveal>
          ))}
        </div>
        {experiments.length > 0 ? (
          <div className="mt-14">
            <p className="kicker mb-4 text-ink-faint">More experiments</p>
            <div data-filter-root className="flex flex-col gap-3">
              {experiments.map((project) => (
                <div key={project.slug} data-tags={project.tags.join(" ")}>
                  <ExperimentRow project={project} />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </TagFilter>
    </PageShell>
  );
}

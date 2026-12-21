import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";
import { ProjectRow } from "@/components/projects/project-row";
import { TagFilter } from "@/components/ui/tag-filter";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected intelligent systems, agentic AI, and automation projects by Bekalu Tamene.",
};

export default async function WorkIndexPage() {
  const projects = await getAllProjects();

  // v1.0.4: tag filter chips across the top (the reference-portfolio
  // pattern). Rows stay server-rendered; FilterRow (client) hides the
  // ones that do not match the active tag. No function props cross
  // the server/client boundary.
  const counts: Record<string, number> = {};
  for (const p of projects) {
    for (const t of p.tags) counts[t] = (counts[t] ?? 0) + 1;
  }
  const tags = Object.keys(counts).sort();

  return (
    <PageShell
      eyebrow="Engineering Work"
      title="Systems I have designed and built"
      lede="Each case study covers the problem, the architecture, and the engineering decisions -- written from the build, not from a template."
    >
      <TagFilter tags={tags} counts={counts} />
      <ul className="work-index mt-4" data-active-tag="">
        {projects.map((project, index) => (
          <ProjectRow
            key={project.slug}
            index={index}
            slug={project.slug}
            title={project.title}
            summary={project.summary}
            status={project.status}
            timeline={project.timeline}
            tags={project.tags}
            image={project.image}
            dataTags={project.tags.join(" ")}
          />
        ))}
      </ul>
    </PageShell>
  );
}

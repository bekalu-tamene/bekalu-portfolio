import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";
import { ProjectRow } from "@/components/projects/project-row";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected intelligent systems, agentic AI, and automation projects by Bekalu Tamene.",
};

export default async function WorkIndexPage() {
  const projects = await getAllProjects();

  return (
    <PageShell
      eyebrow="Engineering Work"
      title="Systems I have designed and built"
      lede="Each case study covers the problem, the architecture, and the engineering decisions -- written from the build, not from a template."
    >
      <ul>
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
          />
        ))}
      </ul>
    </PageShell>
  );
}

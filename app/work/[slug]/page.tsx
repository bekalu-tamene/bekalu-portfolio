import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllProjects, getProject } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";
import { TitleBlock } from "@/components/projects/title-block";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  // Prev/next navigation across the full (sorted) project index --
  // the registry's sort order defines the sequence, so this stays
  // correct automatically as projects are added (spec s12.20).
  const all = await getAllProjects();
  const i = all.findIndex((p) => p.slug === slug);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i < all.length - 1 ? all[i + 1] : null;

  return (
    <PageShell eyebrow="Case Study" title={project.title} lede={project.summary}>
      {/* Engineering-drawing title block: the reusable case-study
          header rendered from frontmatter (spec s12). */}
      <TitleBlock
        cells={[
          { label: "Role", value: project.role },
          { label: "Timeline", value: project.timeline },
          { label: "Status", value: project.status },
          { label: "Stack", value: project.tags.join(", ") },
        ]}
      />

      {project.links && (project.links.repo || project.links.live) ? (
        <div className="mt-6 flex flex-wrap gap-4">
          {project.links.repo ? (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card border border-line-strong px-5 py-2.5 font-mono text-sm uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
            >
              Repository ↗
            </a>
          ) : null}
          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card bg-gold px-5 py-2.5 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
            >
              Live ↗
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="mdx-body mt-12 max-w-(--container-prose)">{project.body}</div>

      {/* Prev / next project navigation (spec s12.20). */}
      <nav
        aria-label="Project navigation"
        className="mt-16 grid border-t border-line pt-8 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            className="group me-4 border border-line p-4 transition-colors duration-fast hover:border-blue sm:col-start-1"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              ← Previous
            </p>
            <p className="mt-2 font-display text-lg font-bold text-ice group-hover:text-blue">
              {prev.title}
            </p>
          </Link>
        ) : (
          <p className="hidden sm:col-start-1 sm:block" aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="group mt-4 border border-line p-4 text-end transition-colors duration-fast hover:border-blue sm:col-start-2 sm:mt-0"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Next →
            </p>
            <p className="mt-2 font-display text-lg font-bold text-ice group-hover:text-blue">
              {next.title}
            </p>
          </Link>
        ) : null}
      </nav>

      <div className="mt-12">
        <Link
          href="/work"
          className="font-mono text-sm uppercase tracking-wider text-muted transition-colors duration-fast hover:text-blue"
        >
          ← All work
        </Link>
      </div>
    </PageShell>
  );
}

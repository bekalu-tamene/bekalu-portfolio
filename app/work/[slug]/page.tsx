import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllProjects, getProject } from "@/lib/content/registry";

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

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-gold">
        {project.status} - {project.timeline}
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ice sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{project.summary}</p>

      <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-card border border-line bg-surface p-4">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">Role</dt>
          <dd className="mt-1 text-ice">{project.role}</dd>
        </div>
        <div className="rounded-card border border-line bg-surface p-4">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">Timeline</dt>
          <dd className="mt-1 text-ice">{project.timeline}</dd>
        </div>
        <div className="rounded-card border border-line bg-surface p-4">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">Stack</dt>
          <dd className="mt-1 text-ice">{project.tags.join(", ")}</dd>
        </div>
      </dl>

      <div className="mdx-body mt-12 max-w-[44rem]">{project.body}</div>

      {project.links && (project.links.repo || project.links.live) && (
        <div className="mt-10 flex flex-wrap gap-4">
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card border border-line-strong px-5 py-3 font-mono text-sm uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
            >
              Repository
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card bg-gold px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
            >
              Live
            </a>
          )}
        </div>
      )}

      <div className="mt-14">
        <Link
          href="/work"
          className="font-mono text-sm uppercase tracking-wider text-muted transition-colors duration-fast hover:text-blue"
        >
          ← All work
        </Link>
      </div>
    </main>
  );
}

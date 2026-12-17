import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/content/registry";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected intelligent systems, agentic AI, and automation projects by Bekalu Tamene.",
};

export default async function WorkIndexPage() {
  const projects = await getAllProjects();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-gold">
        Selected Work
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ice sm:text-5xl">
        Things I Have Built
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Intelligent systems, agentic applications, and automation -- each
        built end-to-end, each with the reasoning behind it.
      </p>

      <ul className="mt-12 space-y-8">
        {projects.map((project) => (
          <li key={project.slug} className="block">
            <Link
              href={`/work/${project.slug}`}
              className="group block rounded-card border border-line bg-surface p-6 transition-colors duration-fast hover:border-blue"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-ice group-hover:text-blue">
                  {project.title}
                </h2>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.status} - {project.timeline}
                </span>
              </div>
              <p className="mt-3 text-muted">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-pill border border-line bg-elevated px-3 py-1 font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

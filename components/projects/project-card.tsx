import Image from "next/image";
import { ViewTransition } from "react";
import type { ProjectFrontmatter } from "@/lib/content/schemas";
import { AppLink } from "@/components/ui/app-link";
import { TiltCard } from "@/components/ui/tilt-card";
import { ArrowUpRight } from "@/components/ui/icons";

export const STATUS_LABEL: Record<ProjectFrontmatter["status"], string> = {
  live: "Live",
  active: "In development",
  completed: "Shipped",
  archived: "Archived",
};

const STATUS_CLASS: Record<ProjectFrontmatter["status"], string> = {
  live: "chip-live",
  active: "chip-accent",
  completed: "chip-solid",
  archived: "",
};

/**
 * ProjectCard — the featured-work card. Its cover is a shared element: the
 * same `ViewTransition` name wraps the cover on the case-study page, so on
 * supported browsers clicking the card morphs the cover into the page hero.
 */
export function ProjectCard({
  project,
  className = "",
  sizes = "(min-width: 1024px) 56vw, 100vw",
  eager = false,
}: {
  project: {
    slug: string;
    title: string;
    summary: string;
    status: ProjectFrontmatter["status"];
    timeline: string;
    tags: string[];
    cover: string | null;
  };
  className?: string;
  sizes?: string;
  /** true for cards that are above the fold (first row) so their cover loads eagerly */
  eager?: boolean;
}) {
  return (
    <TiltCard className={`h-full ${className}`}>
      <AppLink href={`/work/${project.slug}`} className="group flex h-full flex-col">
        <div className="relative overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface">
          <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
            <div className="relative aspect-[16/10] overflow-hidden">
              {project.cover ? (
                <Image
                  src={project.cover}
                  alt={`${project.title} · interface preview`}
                  fill
                  sizes={sizes}
                  loading={eager ? "eager" : "lazy"}
                  fetchPriority={eager ? "high" : undefined}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
              ) : (
                <div className="grid-paper absolute inset-0 grid place-items-center">
                  <span className="kicker">Add a cover.png to this project folder</span>
                </div>
              )}
            </div>
          </ViewTransition>
          <span
            className={`chip absolute left-4 top-4 border-transparent shadow-float ${STATUS_CLASS[project.status]}`}
          >
            <span className={`size-1.5 rounded-full ${project.status === "live" ? "bg-mint" : "bg-accent"}`} />
            {STATUS_LABEL[project.status]}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-1 pt-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="display text-[1.9rem] text-ink sm:text-[2.4rem]">{project.title}</h3>
            <span className="arrow-btn mt-1 shrink-0 text-[1.1rem]">
              <ArrowUpRight />
            </span>
          </div>
          <p className="mt-3 max-w-[46rem] text-[1rem] leading-relaxed text-ink-soft">{project.summary}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
            <li className="chip chip-accent">{project.timeline}</li>
          </ul>
        </div>
      </AppLink>
    </TiltCard>
  );
}

/** Compact row for the smaller "experiments". */
export function ExperimentRow({
  project,
}: {
  project: {
    slug: string;
    title: string;
    summary: string;
    status: ProjectFrontmatter["status"];
    timeline: string;
    tags: string[];
    cover: string | null;
  };
}) {
  return (
    <AppLink
      href={`/work/${project.slug}`}
      className="group flex items-center gap-5 rounded-[var(--r-lg)] border border-line bg-surface p-3 transition-colors hover:border-line-strong sm:items-center"
    >
      <div className="relative aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-[var(--r-md)] border border-line bg-raised sm:w-44">
        {project.cover ? (
          <Image
            src={project.cover}
            alt=""
            fill
            sizes="176px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="kicker">
          {STATUS_LABEL[project.status]} · {project.timeline}
        </p>
        <p className="display mt-1 text-xl text-ink sm:text-2xl">{project.title}</p>
        <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{project.summary}</p>
      </div>
      <span className="arrow-btn hidden sm:inline-grid">
        <ArrowUpRight />
      </span>
    </AppLink>
  );
}

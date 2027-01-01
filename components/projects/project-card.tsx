import Image from "next/image";
import { ViewTransition } from "react";
import type { ProjectFrontmatter } from "@/lib/content/schemas";
import { AppLink } from "@/components/ui/app-link";
import { TiltCard } from "@/components/ui/tilt-card";
import { ArrowUpRight, Play } from "@/components/ui/icons";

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

/** The exact status shown on a card: the author's note when given, else the label for the status. */
export function statusText(project: { status: ProjectFrontmatter["status"]; statusNote?: string }) {
  return project.statusNote ?? STATUS_LABEL[project.status];
}

export function StatusChip({ project, className = "" }: { project: { status: ProjectFrontmatter["status"]; statusNote?: string }; className?: string }) {
  return (
    <span className={`chip ${STATUS_CLASS[project.status]} ${className}`}>
      <span className={`size-1.5 rounded-full ${project.status === "live" ? "bg-mint" : "bg-accent"}`} />
      {statusText(project)}
    </span>
  );
}

export type CardProject = {
  slug: string;
  title: string;
  summary: string;
  status: ProjectFrontmatter["status"];
  statusNote?: string;
  category?: string;
  timeline: string;
  tags: string[];
  cover: string | null;
  links?: { repo?: string; live?: string; docs?: string };
  demo?: { seconds: number };
};

/** The destinations under a card: the case study, the code, the recorded demo (where one exists) and the live app. */
export function ProjectLinks({ project, className = "" }: { project: CardProject; className?: string }) {
  const live = project.links?.live;
  const repo = project.links?.repo;
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`} aria-label={`Links for ${project.title}`}>
      <li>
        <AppLink href={`/work/${project.slug}`} className="chip chip-accent transition-colors hover:border-accent">
          View case study
        </AppLink>
      </li>
      {project.demo ? (
        <li>
          <AppLink
            href={`/work/${project.slug}#demo`}
            className="chip chip-live transition-colors hover:border-accent"
            aria-label={`Demo video · ${Math.floor(project.demo.seconds / 60)}:${String(project.demo.seconds % 60).padStart(2, "0")} — ${project.title}`}
          >
            <Play className="text-[0.9em]" />
            Demo video · {Math.floor(project.demo.seconds / 60)}:{String(project.demo.seconds % 60).padStart(2, "0")}
          </AppLink>
        </li>
      ) : null}
      {repo ? (
        <li>
          <a href={repo} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-accent hover:text-ink">
            Source code
            <ArrowUpRight className="text-[0.9em]" />
          </a>
        </li>
      ) : null}
      {live ? (
        <li>
          <a href={live} target="_blank" rel="noopener noreferrer" className="chip chip-live transition-colors hover:border-accent">
            Live demo
            <ArrowUpRight className="text-[0.9em]" />
          </a>
        </li>
      ) : null}
    </ul>
  );
}

/**
 * ProjectCard — the featured-work card. Its cover is a shared element: the
 * same `ViewTransition` name wraps the cover on the case-study page, so on
 * supported browsers clicking the card morphs the cover into the page hero.
 * The three destinations sit under the card as separate links.
 */
export function ProjectCard({
  project,
  className = "",
  sizes = "(min-width: 1024px) 56vw, 100vw",
  eager = false,
}: {
  project: CardProject;
  className?: string;
  sizes?: string;
  /** true for cards that are above the fold (first row) so their cover loads eagerly */
  eager?: boolean;
}) {
  return (
    <TiltCard className={`h-full ${className}`}>
      <div className="flex h-full flex-col">
        <AppLink href={`/work/${project.slug}`} className="group flex flex-1 flex-col">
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
            <StatusChip project={project} className="absolute left-4 top-4 shadow-float" />
          </div>

          <div className="flex flex-1 flex-col px-1 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                {project.category ? <p className="kicker text-ink-faint">{project.category}</p> : null}
                <h3 className="display mt-1 text-[1.9rem] text-ink sm:text-[2.4rem]">{project.title}</h3>
              </div>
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
        <ProjectLinks project={project} className="mt-4" />
      </div>
    </TiltCard>
  );
}

/** Compact row for the smaller "experiments". */
export function ExperimentRow({ project }: { project: CardProject }) {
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
          {statusText(project)} · {project.timeline}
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

import type { Metadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { getAllProjects, getProject, getRawBody, headingsOf } from "@/lib/content/registry";
import { ogImage } from "@/lib/og";
import { STATUS_LABEL } from "@/components/projects/project-card";
import { PipelineDiagram } from "@/components/projects/pipeline";
import { DemoVideo } from "@/components/projects/demo-video";
import { TableOfContents } from "@/components/ui/toc";
import { AppLink } from "@/components/ui/app-link";
import { ArrowRight, ArrowUpRight, Play } from "@/components/ui/icons";
import { site, siteUrl } from "@/lib/site";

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
  // Search results: a short title and description from the content file when set,
  // otherwise the project's own title and summary.
  return {
    title: project.seoTitle ?? project.title,
    description: project.seoDescription ?? project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "website",
      url: `/work/${project.slug}`,
      title: `${project.title} · case study`,
      description: project.summary,
      images: [{ url: ogImage(project.slug), width: 1200, height: 630, alt: `${project.title} case study` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · case study`,
      images: [ogImage(project.slug)],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const all = await getAllProjects();
  const i = all.findIndex((p) => p.slug === slug);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i < all.length - 1 ? all[i + 1] : null;

  const body = getRawBody("projects", slug);
  const headings = body ? headingsOf(body) : [];

  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: "AI system",
    operatingSystem: "Web",
    author: { "@type": "Person", name: site.name, url: "https://github.com/bekalu-tamene" },
    ...(project.links?.repo ? { codeRepository: project.links.repo } : {}),
    ...(project.links?.live ? { url: project.links.live } : {}),
  };

  // Search results can show the recorded demo as a video: absolute URLs, the
  // poster, the recording date and the length (https://schema.org/VideoObject).
  const videoLd = project.demo
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: `${project.title} · live demo`,
        description: project.demo.note,
        thumbnailUrl: [`${siteUrl}${project.demo.poster}`],
        uploadDate: project.demo.recorded,
        duration: `PT${project.demo.seconds}S`,
        contentUrl: `${siteUrl}${project.demo.src}`,
        embedUrl: `${siteUrl}/work/${project.slug}`,
      }
    : null;

  return (
    <main id="main" tabIndex={-1} className="page-pad relative">
      <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="kicker flex items-center gap-2 pt-2">
          <AppLink href="/" className="u-link">
            Home
          </AppLink>
          <span aria-hidden="true" className="text-ink-faint">
            /
          </span>
          <AppLink href="/work" className="u-link">
            Work
          </AppLink>
          <span aria-hidden="true" className="text-ink-faint">
            /
          </span>
          <span className="text-ink">{project.title}</span>
        </nav>

        <section className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="flex flex-wrap items-center gap-3">
              <span
                className={`chip ${project.status === "live" ? "chip-live" : "chip-accent"}`}
              >
                <span className={`size-1.5 rounded-full ${project.status === "live" ? "bg-mint" : "bg-accent"}`} />
                {STATUS_LABEL[project.status]}
              </span>
              <span className="kicker text-ink-faint">Case study</span>
            </p>
            <h1 className="display mt-5 text-[2.9rem] text-ink sm:text-6xl lg:text-[4.75rem]">{project.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft md:text-xl">{project.summary}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
              <Fact label="Role" value={project.role} />
              <Fact label="Timeline" value={project.timeline} />
              <Fact label="Status" value={STATUS_LABEL[project.status]} />
              <div className="min-w-0">
                <dt className="kicker text-ink-faint">Stack</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {project.demo ? (
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#demo" className="btn btn-primary">
                  <Play className="text-[1.05em]" />
                  Watch the demo
                </a>
                {project.links?.live ? (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    Live demo
                    <ArrowUpRight className="text-[1.05em]" />
                  </a>
                ) : null}
                {project.links?.repo ? (
                  <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    Repository
                    <ArrowUpRight className="text-[1.05em]" />
                  </a>
                ) : null}
                {project.links?.docs ? (
                  <a href={project.links.docs} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    Docs
                    <ArrowUpRight className="text-[1.05em]" />
                  </a>
                ) : null}
              </div>
            ) : project.links?.repo || project.links?.live || project.links?.docs ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links?.live ? (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Live demo
                    <ArrowUpRight className="text-[1.05em]" />
                  </a>
                ) : null}
                {project.links?.repo ? (
                  <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    Repository
                    <ArrowUpRight className="text-[1.05em]" />
                  </a>
                ) : null}
                {project.links?.docs ? (
                  <a href={project.links.docs} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    Docs
                    <ArrowUpRight className="text-[1.05em]" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface shadow-float">
                {project.cover ? (
                  <Image
                    src={project.cover}
                    alt={`${project.title} · interface preview`}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid-paper absolute inset-0 grid place-items-center">
                    <span className="kicker">Add a cover.png to this project folder</span>
                  </div>
                )}
              </div>
            </ViewTransition>
            <p className="kicker mt-3 text-ink-faint">
              {project.cover
                ? "Cover: interface preview from the deployed build or the repository."
                : "No cover yet."}
            </p>
          </div>
        </section>

        <DemoVideo project={project} />

        {project.metrics.length > 0 ? (
          <section aria-label="Key numbers" className="mt-16">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-xl)] border border-line bg-line lg:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col bg-surface p-5 sm:p-6">
                  {/* dt first in the DOM (valid definition list); visually the value leads */}
                  <dt className="kicker order-2 mt-1.5 text-ink-soft">{m.label}</dt>
                  <dd className="order-1">
                    <span className="display block text-[2rem] text-ink sm:text-[2.6rem]">{m.value}</span>
                    {m.note ? <span className="mt-1 block text-xs leading-snug text-ink-faint">{m.note}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <div className="mt-16 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,50rem)_13rem]">
          <aside className="order-2 no-print lg:order-1">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
            </div>
          </aside>
          <article className="order-1 min-w-0 lg:order-2">
            {project.pipeline ? <PipelineDiagram pipeline={project.pipeline} /> : null}
            <div className="prose">{project.body}</div>
            {project.gallery.length > 0 ? (
              <section aria-label="More from the build" className="mt-16">
                <p className="kicker text-ink-faint">More from the build</p>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {project.gallery.map((g) => (
                    <figure key={g.src}>
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface">
                        <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                      </div>
                      <figcaption className="mt-2 text-xs text-ink-faint">{g.alt}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}
          </article>
          <div className="no-print hidden xl:block lg:order-3" />
        </div>

        <nav aria-label="Project navigation" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {prev ? (
            <NavCard href={`/work/${prev.slug}`} label="Previous" title={prev.title} />
          ) : (
            <span aria-hidden="true" />
          )}
          {next ? (
            <NavCard href={`/work/${next.slug}`} label="Next" title={next.title} align="end" />
          ) : null}
        </nav>
        <p className="mt-10">
          <AppLink href="/work" className="u-link text-ink-soft hover:text-ink">
            ← All work
          </AppLink>
        </p>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd ? [softwareLd, videoLd] : softwareLd) }}
      />
    </main>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="kicker text-ink-faint">{label}</dt>
      <dd className="mt-1 text-[0.98rem] font-medium text-ink">{value}</dd>
    </div>
  );
}

function NavCard({ href, label, title, align }: { href: string; label: string; title: string; align?: "end" }) {
  return (
    <AppLink
      href={href}
      className={`group rounded-[var(--r-lg)] border border-line bg-surface p-5 transition-colors hover:border-line-strong ${
        align === "end" ? "sm:text-end" : ""
      }`}
    >
      <span className="kicker flex items-center gap-2 text-ink-faint">
        {label}
        <ArrowRight className={`text-[0.9em] ${align === "end" ? "rotate-180" : ""}`} />
      </span>
      <span className="display mt-2 block text-2xl text-ink transition-colors group-hover:text-accent-text">{title}</span>
    </AppLink>
  );
}

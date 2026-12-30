import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/ui/page-shell";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { CopyButton } from "@/components/ui/copy-button";
import { ResumeActions } from "@/components/resume/resume-actions";
import { ChannelIcon, MapPin } from "@/components/ui/icons";
import { getResume, getProjectIndex } from "@/lib/content/registry";
import { principles } from "@/lib/profile";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, ${site.role}: agentic systems, RAG and full-stack engineering. Print-friendly.`,
  alternates: { canonical: "/resume" },
};

export default async function ResumePage() {
  const r = getResume();
  const titles = new Map(getProjectIndex().map((p) => [p.slug, p.title] as const));

  return (
    <PageShell
      eyebrow="Résumé"
      title={
        <>
          {r.name}
          <span className="mt-2 block text-[0.5em] font-sans font-normal tracking-normal text-ink-soft print:whitespace-nowrap print:text-[0.42em] print:mt-1">
            {r.headline}
          </span>
        </>
      }
      aside={<ResumeActions pdfPath="/resume/bekalu-tamene-resume.pdf" />}
    >
      {/* Two-column dossier on screen; single clean column on paper */}
      <div className="mt-10 grid gap-10 print:mt-6 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4">
          <div className="print:flex print:flex-wrap print:items-center print:gap-x-5 print:gap-y-1 lg:sticky lg:top-24">
            <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface print:size-24 print:rounded-lg">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${r.name}`}
                fill
                loading="eager"
                sizes="160px"
                fetchPriority="high"
                className="object-cover"
              />
            </div>
            <div className="mt-5 print:contents">
              <p className="mt-1 text-[0.95rem] font-medium text-ink-soft print:text-sm">{r.headline}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
                <span className="dot-live" />
                {site.availability}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-ink-soft">
                <MapPin style={{ fontSize: "1.05rem" }} />
                {r.location}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-ink-soft print:order-5 print:mt-3 print:basis-full print:text-[0.9rem] print:leading-snug print:text-black">
                {r.summary}
              </p>

              <ul className="mt-5 flex-wrap gap-x-5 space-y-1.5 text-sm print:order-6 print:mt-2.5 print:flex print:gap-y-1 print:space-y-0 print:text-[0.82rem]">
                <li className="flex items-center gap-2">
                  <span className="size-6 text-ink-faint" aria-hidden="true" />
                  <CopyButton text={r.email} label={r.email} className="print:hidden" />
                  <a href={`mailto:${r.email}`} className="hidden print:inline print:no-underline">
                    {r.email}
                  </a>
                </li>
                {r.phone ? (
                  <li className="flex items-center gap-2">
                    <span className="size-6 text-ink-faint" aria-hidden="true" />
                    <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="u-link print:no-underline">
                      <span className="print:hidden">{r.phone}</span>
                      <span className="hidden print:inline">{r.phone}</span>
                    </a>
                  </li>
                ) : null}
                {r.links.github ? (
                  <li className="flex items-center gap-2">
                    <span className="grid size-6 place-items-center text-ink-faint" aria-hidden="true">
                      <ChannelIcon name="github" style={{ fontSize: "1rem" }} />
                    </span>
                    <a href={r.links.github} target="_blank" rel="noopener noreferrer" className="u-link print:no-underline">
                      <span className="print:hidden">GitHub</span>
                      <span className="hidden print:inline">{r.links.github.replace("https://", "")}</span>
                    </a>
                  </li>
                ) : null}
                {r.links.linkedin ? (
                  <li className="flex items-center gap-2">
                    <span className="grid size-6 place-items-center text-ink-faint" aria-hidden="true">
                      <ChannelIcon name="linkedin" style={{ fontSize: "1rem" }} />
                    </span>
                    <a href={r.links.linkedin} target="_blank" rel="noopener noreferrer" className="u-link print:no-underline">
                      <span className="print:hidden">LinkedIn</span>
                      <span className="hidden print:inline">{r.links.linkedin.replace("https://", "")}</span>
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </aside>

        <div className="space-y-12 print:space-y-5 lg:col-span-8">
          <Reveal as="section">
            <h2 className="resume-h">Independent AI engineering projects</h2>
            <ol className="mt-5 space-y-8 print:space-y-4">
              {r.projects.map((project, i) => (
                <li key={project.title} className="print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-tight text-ink print:text-[1.05rem] print:text-black">
                      <span className="num mr-2 text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                      {project.title}
                    </h3>
                    <p className="kicker text-ink-faint">{project.tagline}</p>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-[0.95rem] leading-relaxed text-ink-soft print:mt-1.5 print:space-y-1 print:text-[0.88rem] print:text-gray-800">
                    {project.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="mt-[0.72em] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm print:hidden">
                    {project.caseStudy ? (
                      <AppLink href={project.caseStudy} className="u-link">
                        Case study: {titles.get(project.caseStudy.replace("/work/", "")) ?? project.title}
                      </AppLink>
                    ) : null}
                    {project.links?.repo ? (
                      <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="u-link">
                        GitHub ↗
                      </a>
                    ) : null}
                    {project.links?.live ? (
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="u-link">
                        Live demo ↗
                      </a>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="section">
            <h2 className="resume-h">Technical skills</h2>
            <div className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 print:grid-cols-2 print:gap-x-6 print:gap-y-2.5">
              {r.skills.map((group) => (
                <div key={group.group} className="print:break-inside-avoid">
                  <h3 className="kicker text-ink">{group.group}</h3>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5 print:gap-1">
                    {group.items.map((item) => (
                      <li key={item} className="chip print:border-gray-400 print:text-gray-800 print:text-[0.74rem]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal as="section">
            <h2 className="resume-h">Education</h2>
            <ul className="mt-4 space-y-2">
              {r.education.map((e) => (
                <li key={e.school} className="print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="text-lg font-semibold text-ink print:text-[1rem] print:text-black">
                      {e.school}
                      <span className="font-normal text-ink-soft"> — {e.degree}</span>
                    </p>
                    {e.period ? <p className="num text-xs text-ink-faint">{e.period}</p> : null}
                  </div>
                  {e.details ? <p className="text-sm text-ink-soft">{e.details}</p> : null}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="print:hidden">
            <h2 className="resume-h">How I work</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {principles.map((p) => (
                <li key={p.title} className="text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">{p.title}.</span> {p.body}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <AppLink href="/work" className="btn btn-ghost">
                See the work behind the résumé
              </AppLink>
            </p>
          </Reveal>
        </div>
      </div>
    </PageShell>
  );
}

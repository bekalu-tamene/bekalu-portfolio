import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Professional résumé of Bekalu Tamene, AI Engineer -- experience, education, and skills.",
};

/**
 * Résumé page (Phase 5).
 *
 * Every [ bracketed ] value is a placeholder for verified information
 * only you can supply -- the spec forbids fabricated employment or
 * education records, so those sections ship as clearly-marked
 * placeholders rather than invented history (docs/PLACEHOLDERS.md).
 *
 * The page is print-ready: the print stylesheet in globals.css drops
 * the chrome and keeps the record, so File → Print produces a clean
 * paper/PDF copy -- the "downloadable résumé" without a PDF asset.
 */
export default function ResumePage() {
  return (
    <PageShell
      eyebrow="Résumé"
      title="Professional record"
      lede="A structured summary of experience and skills. Print this page (Ctrl+P) for a clean one-sheet copy."
    >
      <div className="space-y-16">
        <Reveal>
          <section>
            <SectionHeader numeral="01" label="Experience" />
            <ul className="mt-6 max-w-(--container-prose) space-y-8">
              <li>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-lg font-bold text-ice">
                    AI Engineer -- Independent
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    2025 -- Present
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                  Designing and building agentic research systems,
                  process-intelligence platforms, and automation pipelines
                  across the projects listed under Work.
                </p>
              </li>
              {/* Phase 5 placeholder: earlier roles. Duplicate the <li>
                  above per role -- title, period, one honest paragraph.
                  Delete this comment when done. */}
              <li className="rounded-card border border-line bg-surface p-5 font-mono text-xs leading-relaxed text-muted">
                [Experience placeholder] Earlier positions go here -- one
                list item per role: title, employer, dates, and what you
                actually built or owned. Add only roles you can verify.
              </li>
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <SectionHeader numeral="02" label="Skills" />
            <dl className="mt-6 grid gap-8 md:grid-cols-2">
              {[
                {
                  group: "AI / ML Engineering",
                  items:
                    "Agentic system design, retrieval pipelines (chunking, embeddings), prompt & evaluation tooling, time-series baselines, deterministic theme extraction",
                },
                {
                  group: "Software Engineering",
                  items:
                    "TypeScript, Python, React 19, Next.js (App Router), FastAPI, PostgreSQL, Zod-validated schemas, strict TypeScript",
                },
                {
                  group: "Automation & Ops",
                  items:
                    "Workflow state machines, approval gates, Telegram/CRM/email integrations, workflow monitoring, Git-based publishing",
                },
                {
                  group: "Working Practices",
                  items:
                    "Evidence-based claims, schema-first design, phase-gated delivery, documentation as part of the build",
                },
              ].map((g) => (
                <div key={g.group}>
                  <dt className="font-mono text-xs uppercase tracking-widest text-gold">
                    {g.group}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">
                    {g.items}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <SectionHeader numeral="03" label="Education" />
            <ul className="mt-6 max-w-(--container-prose) space-y-4">
              <li className="rounded-card border border-line bg-surface p-5 font-mono text-xs leading-relaxed text-muted">
                [Education placeholder] Degree or training entries go here:
                institution, program, years, and any distinction you can
                verify. Delete this block if you prefer not to list
                education.
              </li>
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <SectionHeader numeral="04" label="Download" />
            <p className="mt-6 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
              No static PDF is shipped yet: a résumé file should be produced
              from verified professional history, not placeholder text. The
              print stylesheet makes this page itself the clean one-sheet
              copy until that file exists (Ctrl+P → Save as PDF).
            </p>
          </section>
        </Reveal>
      </div>
    </PageShell>
  );
}

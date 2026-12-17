import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Professional résumé of Bekalu Tamene, AI Engineer -- experience, education, and skills.",
};

export default function ResumePage() {
  return (
    <PageShell
      eyebrow="Résumé"
      title="Professional record"
      lede="A structured summary of experience and skills. The downloadable PDF will be attached here in Phase 5, when the real content lands."
    >
      <div className="space-y-16">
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
          </ul>
          {/* Full employment history is added in Phase 5 with the real
              content pass -- the spec forbids fabricated records, so
              this page ships as the honest structural template. */}
        </section>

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

        <section>
          <SectionHeader numeral="03" label="Download" />
          <p className="mt-6 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
            The one-page PDF résumé will be available for download here.
            It is intentionally not generated yet: it should be produced
            from verified professional history (Phase 5, real content),
            not placeholder text.
          </p>
        </section>
      </div>
    </PageShell>
  );
}

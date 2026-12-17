import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Intelligent systems, agentic AI, and automation capabilities of Bekalu Tamene, AI Engineer.",
};

const capabilityAreas = [
  {
    numeral: "01",
    title: "Agentic AI Engineering",
    items: [
      "Multi-agent planning and execution loops (plan → retrieve → read → synthesize)",
      "Tool-use design with explicit gateways and policy enforcement",
      "Evidence-grounded synthesis with citation validation",
      "Human approval gates, checkpointing, and idempotent recovery",
      "Cost and execution budgets; evaluation fixtures and failure testing",
    ],
  },
  {
    numeral: "02",
    title: "Intelligent Systems",
    items: [
      "Time-series baselines with seasonality awareness",
      "Anomaly scoring and deviation alerts that carry context",
      "Retrieval pipelines: chunking, embeddings, evidence assembly",
      "Deterministic theme extraction where determinism matters",
      "Structured outputs and schema-validated content flows",
    ],
  },
  {
    numeral: "03",
    title: "Automation Engineering",
    items: [
      "Workflow state machines with observable states",
      "Lead intake → research → qualification → draft → approval pipelines",
      "Email/CRM integrations and Telegram notification",
      "Data collection and monitoring workflows",
      "Multi-tenant SaaS architecture (FastAPI, PostgreSQL, Alembic)",
    ],
  },
];

export default function CapabilitiesPage() {
  return (
    <PageShell
      eyebrow="Capabilities"
      title="What I engineer, end to end"
      lede="Three practice areas, one standard: systems whose reasoning a human can inspect and verify."
    >
      <div className="space-y-16">
        {capabilityAreas.map((area) => (
          <section key={area.numeral} aria-labelledby={`cap-${area.numeral}`}>
            <SectionHeader numeral={area.numeral} label={area.title} />
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {area.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1 shrink-0 font-mono text-xs text-gold" aria-hidden="true">
                    /
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}

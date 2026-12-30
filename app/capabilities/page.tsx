import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { ArrowRight } from "@/components/ui/icons";
import { principles } from "@/lib/profile";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description: `What ${site.name} engineers end to end: agentic systems with audit trails, grounding and evaluation, automation and reliable AI products. Each skill links to where it was used.`,
  alternates: { canonical: "/capabilities" },
};

type Item = { label: string; href: string; project: string };

const AREAS: { index: string; title: string; lede: string; items: Item[] }[] = [
  {
    index: "01",
    title: "Agentic systems and auditability",
    lede: "Agents whose decisions leave evidence: plans, budgets, gates and traces a person can inspect after the fact.",
    items: [
      { label: "Multi-stage agent loops (plan → retrieve → synthesize → critic), bounded by steps, time and tokens", href: "/work/atlas", project: "ATLAS" },
      { label: "Tool gateways with policy enforcement, argument allowlists and per-workspace rate limits", href: "/work/opsmesh", project: "OpsMesh" },
      { label: "Human approval gates: payload-hash-bound, single-use, workspace-scoped approvals", href: "/work/opsmesh", project: "OpsMesh" },
      { label: "Checkpointing, idempotent recovery and a lease-based worker queue", href: "/work/opsmesh", project: "OpsMesh" },
      { label: "MCP servers exposing typed CRM tools to other agents", href: "/work/opsmesh", project: "OpsMesh" },
    ],
  },
  {
    index: "02",
    title: "Grounding, RAG and evaluation",
    lede: "Making generated output checkable: retrieval before generation, citations that resolve, and evals that gate the build.",
    items: [
      { label: "Document ingestion, chunking and vector retrieval over technical corpora", href: "/work/atlas", project: "ATLAS" },
      { label: "Citation validation as a separate critic stage", href: "/work/atlas", project: "ATLAS" },
      { label: "Citation-or-abstain analyst with schema validation and a deterministic rescue", href: "/work/marketpulse-ai", project: "MarketPulse AI" },
      { label: "Fixture-based, deterministic eval suites: 32 workflow scenarios and a 109-case analyst corpus", href: "/work/marketpulse-ai", project: "MarketPulse AI" },
      { label: "Grounded product features: answer keys withheld, HMAC-signed chat history, numbers validated", href: "/work/uat-prep-pro", project: "UAT Prep Pro" },
    ],
  },
  {
    index: "03",
    title: "Automation, products and reliability",
    lede: "Systems that survive contact with real users, real providers and the free tier they run on.",
    items: [
      { label: "A 16-state workflow with two human gates and an honest send-outcome ledger", href: "/work/opsmesh", project: "OpsMesh" },
      { label: "Multi-tenant SaaS with PostgreSQL row-level security and default-deny tenancy", href: "/work/marketpulse-ai", project: "MarketPulse AI" },
      { label: "Market-evidence pipelines over free, keyless providers (GDELT, Google News RSS, Hacker News, DuckDuckGo)", href: "/work/marketpulse-ai", project: "MarketPulse AI" },
      { label: "Local payment realities: CBE / Telebirr reference verification with Telegram approvals", href: "/work/uat-prep-pro", project: "UAT Prep Pro" },
      { label: "Free-tier production: Docker on Render, Next.js on Vercel, cold-start honesty included", href: "/work/atlas", project: "ATLAS" },
    ],
  },
];

const STACK: { group: string; items: string[] }[] = [
  { group: "Languages & runtime", items: ["Python 3.11–3.12", "TypeScript (strict)", "SQL", "Bash / PowerShell", "Node.js"] },
  { group: "AI & LLM", items: ["Groq gpt-oss-120b / 20b", "OpenAI-compatible providers", "Jina embeddings", "PydanticAI", "structured output (JSON mode)"] },
  { group: "Backend", items: ["FastAPI", "Pydantic v2", "SQLAlchemy async", "Alembic", "PostgreSQL (RLS)", "SQLite", "Redis / Dramatiq"] },
  { group: "Frontend", items: ["React 19", "Next.js 16 (App Router)", "Tailwind CSS v4", "Vite", "TanStack Query", "MDX", "SSE streaming"] },
  { group: "Operations", items: ["Docker", "Render", "Vercel", "Supabase", "GitHub Actions", "OpenTelemetry", "MCP"] },
];

const NEXT_AREAS: { index: string; title: string; lede: string; items: string[] }[] = [
  {
    index: "04",
    title: "Agent security and red-teaming",
    lede: "The next layer of the same discipline: assume the model gets tricked, and engineer for that day.",
    items: [
      "Adversarial testing of agents: injection corpora, rephrasings, cross-language attacks and documents that carry instructions",
      "Defence evaluation the way researchers do it: measure against adaptive attacks, not the demo",
      "Approval UX that stays readable: narrow tickets, expiry, single use, review fatigue taken seriously",
      "Data-travel rules and hard isolation for agents that touch private data",
    ],
  },
  {
    index: "05",
    title: "LLM product engineering",
    lede: "AI features that behave like product features: predictable, fast, priced and measurable.",
    items: [
      "Streaming chat and assistant UX with citation-first answers",
      "Model routing, fallbacks and cost/latency budgets per feature",
      "Guardrailed generation for numbers, claims and regulated wording",
      "Human-review queues where autonomy should stop",
    ],
  },
  {
    index: "06",
    title: "Knowledge and data engineering",
    lede: "The unglamorous half of every grounded system: getting the right passage to the model.",
    items: [
      "Document pipelines: parsing, structure-aware chunking, incremental refresh",
      "Category schemas and attribute validation that evolve without breaking old records",
      "Embedding strategy and retrieval-quality evaluation",
      "Search and retrieval observability: know what the model actually saw",
    ],
  },
  {
    index: "07",
    title: "Applied AI for Ethiopia",
    lede: "Systems built for local realities: languages, bandwidth, payments and the industries around us.",
    items: [
      "Multilingual assistants: Amharic, Afaan Oromo and Tigrinya alongside English",
      "Low-bandwidth-first interfaces that degrade gracefully on real networks",
      "Maintenance and operations knowledge systems for factories and industry",
      "Integration with local payment and messaging rails",
    ],
  },
];

export default function CapabilitiesPage() {
  return (
    <PageShell
      eyebrow="Capabilities"
      title={
        <>
          What I engineer, <span className="accent-word">end</span> to end.
        </>
      }
      lede="Seven practice areas, one standard: systems whose reasoning a human can inspect and verify. Areas 01 to 03 are in production today, each item linked to the project where it was used. Areas 04 to 07 are where that discipline goes next."
    >
      <div className="mt-12 space-y-16">
        {AREAS.map((area) => (
          <Reveal key={area.index} as="section">
            <header className="border-t border-line pt-6">
              <p className="kicker">
                <span className="text-accent-text">{area.index}</span>
                <span className="mx-2 text-ink-faint">·</span>
                {area.title}
              </p>
              <p className="mt-2 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">{area.lede}</p>
            </header>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {area.items.map((item) => (
                <li key={item.label} className="flex gap-3 text-[0.97rem] leading-relaxed">
                  <span className="mt-1 shrink-0 text-accent-text" aria-hidden="true">
                    /
                  </span>
                  <span className="text-ink-soft">
                    {item.label}
                    <AppLink href={item.href} className="u-link ml-1 whitespace-nowrap text-ink">
                      {item.project}
                    </AppLink>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal as="section">
          <header className="border-t border-line pt-10">
            <p className="kicker text-accent-text">Beyond the current builds</p>
            <h2 className="display mt-3 text-[1.75rem] text-ink sm:text-3xl">
              Where I am taking the same discipline.
            </h2>
            <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">
              The standard does not change with the problem: reasoning a human can inspect, evidence a person can open, failures that say so. These are the areas I am actively building into.
            </p>
          </header>
        </Reveal>

        {NEXT_AREAS.map((area) => (
          <Reveal key={area.index} as="section">
            <header className="border-t border-line pt-6">
              <p className="kicker">
                <span className="text-accent-text">{area.index}</span>
                <span className="mx-2 text-ink-faint">·</span>
                {area.title}
              </p>
              <p className="mt-2 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">{area.lede}</p>
            </header>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {area.items.map((item) => (
                <li key={item} className="flex gap-3 text-[0.97rem] leading-relaxed">
                  <span className="mt-1 shrink-0 text-accent-text" aria-hidden="true">
                    /
                  </span>
                  <span className="text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal as="section">
          <p className="kicker border-t border-line pt-6">
            <span className="text-accent-text">08</span>
            <span className="mx-2 text-ink-faint">·</span>
            Stack
          </p>
          <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
            {STACK.map((g) => (
              <div key={g.group}>
                <h3 className="kicker text-ink">{g.group}</h3>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {g.items.map((i) => (
                    <li key={i} className="chip">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section">
          <p className="kicker border-t border-line pt-6">
            <span className="text-accent-text">05</span>
            <span className="mx-2 text-ink-faint">·</span>
            Working standards
          </p>
          <ol className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t border-line pt-4">
                <span className="num text-xs text-accent-text">0{i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[0.97rem] leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <AppLink href="/work" className="btn btn-primary">
              See the systems behind these claims
              <ArrowRight className="arrow text-[1.05em]" />
            </AppLink>
          </p>
        </Reveal>
      </div>
    </PageShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/page-shell";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { site, contactChannels } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Bekalu Tamene, AI Engineer -- professional background, engineering values, and current focus areas.",
};

export default function AboutPage() {
  return (
    <PageShell eyebrow="About" title="The engineer behind the systems">
      <Reveal>
        <div className="max-w-(--container-prose) space-y-6 text-lg leading-relaxed text-muted">
          <p>
            I am <span className="text-ice">{site.name}</span>, an AI Engineer in{" "}
            {site.location}. I design and build intelligent systems, agentic
            applications, and automation -- software that observes a domain,
            reasons about it, and acts inside well-defined limits.
          </p>
          <p>
            My work spans research agents that synthesize cited briefs,
            process-intelligence platforms that model what &ldquo;normal&rdquo; looks
            like, and lead-to-opportunity agents with human approval gates.
            Across all of it, one principle repeats: a system earns trust
            when a human can inspect its reasoning -- its plans, evidence,
            and limits -- not just its outputs.
          </p>
          {/* Phase 5 placeholder paragraph -- your fuller background
              story. Replace or delete this whole block. */}
          <p className="rounded-card border border-line bg-surface p-5 font-mono text-xs leading-relaxed text-muted">
            [About placeholder] A longer professional narrative goes here:
            how you came into AI engineering, the problems that pull you,
            and what a reader should understand about how you work. Keep it
            factual -- no invented employers or credentials.
          </p>
        </div>
      </Reveal>

      <div className="mt-16 space-y-16">
        <Reveal>
          <section>
            <SectionHeader numeral="01" label="Engineering Values" />
            <ul className="mt-6 max-w-(--container-prose) space-y-4">
              {[
                {
                  title: "Evidence over claims",
                  body: "Every technical claim on this site traces to something inspectable: a repository, an evaluation, or a build. Nothing is inflated.",
                },
                {
                  title: "Guardrails are features",
                  body: "Autonomy that runs inside explicit budgets, approval gates, and audit trails is more useful -- and more honest -- than unchecked cleverness.",
                },
                {
                  title: "Maintainable beats impressive",
                  body: "Typed, validated, documented systems that the next engineer (including future me) can extend without archaeology.",
                },
              ].map((v) => (
                <li key={v.title}>
                  <p className="font-display text-lg font-bold text-ice">{v.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted md:text-base">
                    {v.body}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <SectionHeader numeral="02" label="Current Focus" />
            <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
              {site.specializations.map((s) => (
                <p key={s} className="bg-navy p-6 font-mono text-xs uppercase tracking-widest text-ice">
                  <span className="text-gold">/</span> {s}
                </p>
              ))}
            </div>
            <p className="mt-6 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
              I am currently building agentic research systems with
              verifiable audit trails, and process-intelligence tooling
              for business workflows. {site.availability}.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <SectionHeader numeral="03" label="Direct Channels" />
            <ul className="mt-6 max-w-(--container-prose) space-y-2">
              {contactChannels.map((c) => (
                <li key={c.label} className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-gold">
                    {c.label}
                  </span>
                  <a
                    href={c.href}
                    className="text-sm text-muted transition-colors duration-fast hover:text-ice"
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="border-t border-line pt-8">
            <div className="flex flex-wrap gap-4">
              <Link
                href="/work"
                className="rounded-card bg-gold px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
              >
                See the work
              </Link>
              <Link
                href="/resume"
                className="rounded-card border border-line-strong px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
              >
                Résumé
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </PageShell>
  );
}

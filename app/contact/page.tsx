import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { ContactForm } from "@/components/contact/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Bekalu Tamene, AI Engineer, about intelligent systems, agentic AI, and automation work.",
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Start a conversation"
      lede="Freelance projects, engineering roles, or collaboration on intelligent systems -- tell me what you are building."
    >
      <div className="grid gap-16 md:grid-cols-[2fr_1fr]">
        <div>
          <ContactForm email="bekalutamene160@gmail.com" />
        </div>

        <aside className="space-y-8 md:border-s md:border-line md:ps-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Direct
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="mailto:bekalutamene160@gmail.com"
                  className="text-muted transition-colors duration-fast hover:text-ice"
                >
                  bekalutamene160@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bekalutamene160-byte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors duration-fast hover:text-ice"
                >
                  github.com/bekalutamene160-byte
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Availability
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {site.availability}.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Response
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              I read everything and reply within a few days. Short,
              specific messages get the fastest answers.
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

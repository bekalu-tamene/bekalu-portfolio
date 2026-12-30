import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyButton } from "@/components/ui/copy-button";
import { LocalTime } from "@/components/ui/local-time";
import { ChannelIcon } from "@/components/ui/icons";
import { site, contactChannels, email } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name}, ${site.role}, about AI engineering roles, intelligent systems and automation work.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title={
        <>
          Start a <span className="accent-word">conversation</span>.
        </>
      }
      lede="AI engineering roles, automation projects, or a collaboration on intelligent systems: tell me what you are building. Short, specific messages get the fastest answers."
    >
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <section aria-label="Write a message">
          <ContactForm email={email} />
        </section>

        <aside className="space-y-8 lg:border-l lg:border-line lg:pl-10">
          <div>
            <p className="kicker text-ink-faint">Direct</p>
            <ul className="mt-3 space-y-2.5 text-[0.97rem]">
              <li>
                <CopyButton text={email} label={email} />
              </li>
              {contactChannels.map((c) => (
                <li key={c.key}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="u-link inline-flex items-center gap-2 text-ink-soft hover:text-ink"
                  >
                    <ChannelIcon name={c.key} style={{ fontSize: "1.05rem" }} />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker text-ink-faint">Availability</p>
            <p className="mt-3 flex items-center gap-2 text-[0.97rem] text-ink-soft">
              <span className="dot-live" />
              {site.availability}
            </p>
          </div>
          <div>
            <p className="kicker text-ink-faint">Where & when</p>
            <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">
              {site.location.city}, {site.location.country} · <LocalTime timeZone={site.location.timeZone} /> (East Africa Time, UTC+3)
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

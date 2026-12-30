import { navItems, site, contactChannels, email } from "@/lib/site";
import { AppLink } from "@/components/ui/app-link";
import { ChannelIcon, Mail } from "@/components/ui/icons";
import { LocalTime } from "@/components/ui/local-time";
import { CopyButton } from "@/components/ui/copy-button";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print mt-24 border-t border-line">
      <div className="mx-auto grid w-full max-w-[80rem] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="display text-2xl text-ink">{site.name}</p>
          <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
            {site.role} · {site.specialization}. {site.statement}
          </p>
          <p className="kicker mt-5 flex items-center gap-2 text-ink-faint">
            <span className="dot-live" />
            {site.location.city}, {site.location.country}
            <span aria-hidden="true">·</span>
            <LocalTime timeZone={site.location.timeZone} />
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="kicker text-ink-faint">Explore</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            {navItems.map((item) => (
              <li key={item.href}>
                <AppLink href={item.href} className="u-link text-ink-soft hover:text-ink">
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="kicker text-ink-faint">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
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
            <li className="flex items-center gap-2 pt-2 text-ink-soft">
              <Mail style={{ fontSize: "1.05rem" }} />
              <CopyButton text={email} label={email} />
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-2 border-t border-line px-5 py-6 text-[0.75rem] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-[0.85rem] text-ink-soft">
          © {year} {site.name}.
        </p>
        <p className="text-[0.85rem] text-ink-soft">Every number on this site is checked against a public repository.</p>
      </div>
    </footer>
  );
}

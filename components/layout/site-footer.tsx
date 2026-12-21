import Link from "next/link";
import { navItems, site, contactChannels } from "@/lib/site";
import { CopyEmail, LocalTime } from "@/components/ui/copy-email";

/**
 * Site footer: quiet, typographic, blueprint-adjacent. Three zones --
 * identity line, navigation colophon, contact channels -- separated by
 * hairlines. No newsletter, no social wall: an engineering portfolio's
 * footer states who, where, and how to reach (spec s5: avoid agency-
 * style sales layouts).
 */
export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="site-footer mt-24">
      <div className="mx-auto w-full max-w-(--container-page) px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest text-ice">
              {site.name}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">
              {site.role} · {site.location}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Index
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-ice"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Direct
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {contactChannels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="text-muted transition-colors duration-fast hover:text-ice"
                  >
                    {c.value}
                  </a>
                  {/* v1.0.4: one-click copy for the email channel only. */}
                  {c.label === "Email" ? (
                    <CopyEmail email="bekalutamene160@gmail.com" />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-6">
          <p className="font-mono text-xs text-muted">
            © {year} {site.name}. Built by hand, one phase at a time.
          </p>
          <LocalTime timeZone="Africa/Addis_Ababa" />
          <p className="font-mono text-xs text-muted">
            Rev. 5 <span className="text-gold">/</span> Phases 5-6
          </p>
        </div>
      </div>
    </footer>
  );
}

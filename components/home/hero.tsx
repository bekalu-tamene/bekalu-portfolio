import { site, homeCtas } from "@/lib/site";
import { AppLink } from "@/components/ui/app-link";
import { Magnetic } from "@/components/ui/magnetic";
import { SystemOrbit } from "@/components/home/system-orbit";
import { ArrowRight } from "@/components/ui/icons";

/**
 * Hero — establishes the identity in one screen: AI Engineer, Intelligent
 * Systems & Automation, the brand headline, the two calls to action, and
 * the interactive agent graph (with the portrait card) beside it.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div
        aria-hidden="true"
        className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_10%,black_10%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[120px] sm:right-[6%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[26rem] w-[26rem] rounded-full bg-violet/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-[80rem] gap-10 px-5 pb-14 pt-[calc(var(--header-h)+2rem)] sm:px-8 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:[align-items:safe_center] lg:gap-8 lg:pb-14">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3">
            <span className="kicker flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="dot-live" />
              {site.role} · {site.specialization}
              <span className="text-ink-faint">·</span>
              {site.location.city}, {site.location.country}
            </span>
          </p>

          <h1
            id="hero-title"
            className="display mt-6 text-[clamp(2.15rem,9.2vw,3.6rem)] text-ink lg:text-[4.2rem] xl:text-[4.6rem]"
          >
            <span className="mask-line">
              <span style={{ "--i": 0 } as React.CSSProperties}>Engineering</span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 1 } as React.CSSProperties}>
                <span className="accent-word text-accent-text">Intelligent</span> Systems
              </span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 2 } as React.CSSProperties}>
                for <span className="accent-word">Real-World</span>
              </span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 3 } as React.CSSProperties}>Problems.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">
            {site.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <AppLink href={homeCtas.primary.href} className="btn btn-primary btn-lg">
                {homeCtas.primary.label}
                <ArrowRight className="arrow text-[1.05em]" />
              </AppLink>
            </Magnetic>
            <AppLink href={homeCtas.secondary.href} className="btn btn-ghost btn-lg">
              {homeCtas.secondary.label}
            </AppLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem] font-medium uppercase tracking-[0.13em] text-ink-faint">
            {["Research intelligence", "Agentic workflows", "Business automation", "Market intelligence"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-accent-text">/</span>
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>

        {/* The orbit: four draggable systems around one engineer. */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
            <SystemOrbit />
            <p className="kicker mt-1 text-center text-ink-faint lg:absolute lg:inset-x-0 lg:-bottom-2 lg:text-right">
              Drag a system · click it to open
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-3 flex justify-center lg:-bottom-2"
      >
        <span className="flex flex-col items-center gap-1 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ink-faint">
          <span className="scroll-hint inline-flex h-9 w-5 items-start justify-center rounded-full border border-line-strong pt-1.5">
            <span className="size-1 rounded-full bg-ink-soft" />
          </span>
        </span>
      </div>
    </section>
  );
}

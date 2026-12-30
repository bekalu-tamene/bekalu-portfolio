import { AppLink } from "@/components/ui/app-link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="page-pad relative">
      <div className="mx-auto flex min-h-[60vh] w-full max-w-[80rem] flex-col justify-center px-5 sm:px-8">
        <p className="display text-[7rem] leading-none text-accent-text sm:text-[10rem]">404</p>
        <h1 className="display mt-2 max-w-3xl text-[2.25rem] text-ink sm:text-5xl">
          This route took an <span className="accent-word">illegal</span> transition.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          The page you asked for does not exist (or was moved). No state was persisted. Here is where the work
          actually lives:
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <AppLink href="/" className="btn btn-primary">
              Home
            </AppLink>
          </li>
          <li>
            <AppLink href="/work" className="btn btn-ghost">
              Work
            </AppLink>
          </li>
          <li>
            <AppLink href="/journal" className="btn btn-ghost">
              Journal
            </AppLink>
          </li>
        </ul>
        <p className="kicker mt-8 text-ink-faint">Tip: press Ctrl / ⌘ + K to jump anywhere on the site.</p>
      </div>
    </main>
  );
}

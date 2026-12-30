"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";

/**
 * RuleOfTwo — Meta's Agents Rule of Two as a small checker. Toggle what an
 * agent can do in one session; the verdict follows the rule as Meta states it.
 */
const CAPS = [
  { key: "A", title: "Processes untrusted input", body: "Web pages, emails, documents, issue titles: text that someone else wrote." },
  { key: "B", title: "Reaches private data", body: "Sensitive systems or private data: customer records, mailboxes, secrets." },
  { key: "C", title: "Changes state or talks to the outside", body: "Sends, writes, pays, deploys: anything that leaves the sandbox." },
] as const;

type Cap = (typeof CAPS)[number]["key"];

const PAIR_NOTES: Record<string, string> = {
  AB: "Control state changes and outside communication: require human confirmation before actions, and keep outbound traffic to trusted recipients.",
  AC: "Control sensitive access: run without private data, in a sandbox or test environment with no preloaded sessions.",
  BC: "Control untrusted input: only process data from trusted sources, and filter what reaches the model.",
};

export function RuleOfTwo() {
  const [on, setOn] = useState<Cap[]>([]);
  const toggle = (c: Cap) => setOn((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  const count = on.length;

  let verdict: { level: "ok" | "warn" | "break"; title: string; body: string };
  if (count <= 1) {
    verdict = {
      level: "ok",
      title: "Within the Rule of Two.",
      body: "An exploit needs the chain: untrusted input, private data, and a way out. With one capability or none, the chain is broken before it starts.",
    };
  } else if (count === 2) {
    verdict = {
      level: "warn",
      title: "Within the rule, with one added control.",
      body: PAIR_NOTES[[...on].sort().join("")] ?? "",
    };
  } else {
    verdict = {
      level: "break",
      title: "All three: the rule is broken.",
      body: "The agent should not be permitted to operate autonomously. Put a human in the loop at minimum, or take one capability away.",
    };
  }

  return (
    <figure className="my-8">
      <div className="rule2" data-level={verdict.level}>
        <div className="rule2-grid">
          {CAPS.map((c) => {
            const active = on.includes(c.key);
            return (
              <button
                key={c.key}
                type="button"
                className="rule2-opt"
                aria-pressed={active}
                onClick={() => toggle(c.key)}
              >
                <span className="num rule2-letter">
                  [{c.key}]<span className="sr-only"> toggle</span>
                </span>
                <span className="rule2-title">{c.title}</span>
                <span className="rule2-body">{c.body}</span>
              </button>
            );
          })}
        </div>
        <div className="rule2-chain" aria-hidden="true">
          {CAPS.map((c, i) => {
            const next = i < CAPS.length - 1 ? CAPS[i + 1] : undefined;
            return (
            <span key={c.key} className="flex items-center">
              <span className={`rule2-node ${on.includes(c.key) ? "is-on" : ""}`}>{c.key}</span>
              {next ? <span className={`rule2-link ${on.includes(c.key) && on.includes(next.key) ? "is-on" : ""}`} /> : null}
            </span>
            );
          })}
        </div>
        <figcaption className={`rule2-verdict`} aria-live="polite">
          <span className="num rule2-count">{count} of 3</span>
          <span className="rule2-verdict-title">{verdict.title}</span>
          <span className="rule2-verdict-body">{verdict.body}</span>
        </figcaption>
        <p className="kicker mt-3 text-ink-faint">Toggle the capabilities an agent has within a single session. Nobody has to estimate how clever the model is. You just count.</p>
      </div>
    </figure>
  );
}

/**
 * Lightbox — click a figure to see it full size in a native <dialog>.
 * Closes on Escape, backdrop click or the close button.
 */
export function Lightbox({
  src,
  alt,
  width,
  height,
  caption,
  children,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  const show = () => {
    const d = ref.current;
    if (!d) return;
    if (typeof d.showModal === "function") d.showModal();
  };
  const hide = () => ref.current?.close();

  return (
    <>
      <button type="button" className="zoom-trigger" onClick={show} aria-label={`Enlarge figure: ${caption ?? alt}`}>
        {children}
        <span className="zoom-hint" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5 14 14M5 7h4M7 5v4" />
          </svg>
          Expand
        </span>
      </button>
      <dialog ref={ref} className="lightbox no-print" onClick={(e) => e.target === ref.current && hide()}>
        <div className="lightbox-inner">
          <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1900px) 1800px, 92vw" className="lightbox-img" priority={false} />
          {caption ? <p className="lightbox-caption">{caption}</p> : null}
          <button type="button" className="lightbox-close" onClick={hide} aria-label="Close">
            <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}

import { createElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/**
 * Components available inside every Markdown/MDX file:
 *
 *   <Callout type="note" | "warn" | "tip" title="Optional title">text</Callout>
 *   <Figure src="/images/..." alt="Describe the picture" caption="Optional" />
 *   <KeyPoints title="The short version"><ul><li>…</li></ul></KeyPoints>
 *   <CitationLadder />   and   <RuleOfTwo />   — interactive figures
 *
 * Figures can be enlarged (lightbox). Headings automatically get an anchor
 * link (#) so they can be shared.
 */
import { Lightbox, RuleOfTwo } from "./interactive";
import { CitationLadder } from "./citation-ladder";

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: "note" | "warn" | "tip";
  title?: string;
  children: ReactNode;
}) {
  const labels = { note: "Note", warn: "Heads-up", tip: "Tip" } as const;
  return (
    <aside
      data-callout={type}
      className="my-7 rounded-[var(--r-md)] border p-5 not-italic [&_p]:my-0"
      style={{
        background: "var(--accent-soft)",
        borderColor:
          type === "warn" ? "var(--accent)" : type === "tip" ? "var(--mint)" : "var(--line-strong)",
      }}
    >
      <p
        className="mb-1.5 text-[0.72rem] font-medium uppercase tracking-[0.13em]"
        style={{ color: type === "warn" ? "var(--accent-text)" : type === "tip" ? "var(--mint-text)" : "var(--ink)" }}
      >
        {labels[type]}
        {title ? <> · <span className="normal-case tracking-normal">{title}</span></> : null}
      </p>
      <div className="text-[0.95rem] leading-relaxed text-[var(--ink)]">{children}</div>
    </aside>
  );
}

type FigureProps = Omit<ComponentPropsWithoutRef<typeof Image>, "src" | "width" | "height"> & {
  src: string;
  caption?: string;
};

/** A picture from the /public folder with its size read automatically; click to enlarge. */
export function Figure({ src, alt, caption, className, ...rest }: FigureProps) {
  const rel = src.startsWith("/") ? src.slice(1) : src;
  let width = 1200;
  let height = 750;
  try {
    const buffer = fs.readFileSync(path.join(process.cwd(), "public", rel));
    const size = imageSize(buffer);
    if (size.width && size.height) {
      width = size.width;
      height = size.height;
    }
  } catch {
    // File missing or unreadable: keep a safe default box so a bad path
    // never crashes the build — the broken image is visible in preview.
  }
  return (
    <figure className={className}>
      <Lightbox src={src} alt={alt ?? ""} width={width} height={height} caption={caption}>
        <Image src={src} alt={alt ?? ""} width={width} height={height} {...rest} className="rounded-[var(--r-md)]" />
      </Lightbox>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/**
 * KeyPoints — the "read this first" box at the top of an article.
 *   <KeyPoints title="The short version"><ul><li>…</li></ul></KeyPoints>
 */
export function KeyPoints({ title = "The short version", children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="key-points" aria-label={title}>
      <p className="kicker flex items-center gap-2 text-accent-text">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9l3 3 7-7" />
        </svg>
        {title}
      </p>
      <div className="key-points-body">{children}</div>
    </aside>
  );
}

function headingAnchor(tag: "h2" | "h3" | "h4") {
  function Heading({ id, children }: { id?: string; children?: ReactNode }) {
    return createElement(
      tag,
      { id },
      children,
      id
        ? createElement(
            "a",
            { href: `#${id}`, "aria-label": "Link to this section", className: "heading-anchor" },
            "#",
          )
        : null,
    );
  }
  return Heading;
}

export const mdxComponents = {
  Callout,
  Figure,
  KeyPoints,
  CitationLadder,
  RuleOfTwo,
  h2: headingAnchor("h2"),
  h3: headingAnchor("h3"),
  h4: headingAnchor("h4"),
};

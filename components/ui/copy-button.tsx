"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "@/components/ui/icons";

/**
 * CopyButton — copies text to the clipboard and confirms it inline.
 * `buttonStyle` renders it as a full pill button (for big calls to action).
 */
export function CopyButton({
  text,
  label,
  className = "",
  withIcon = true,
  buttonStyle = false,
}: {
  text: string;
  label: string;
  className?: string;
  withIcon?: boolean;
  buttonStyle?: boolean;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), 1800);
    return () => window.clearTimeout(id);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  if (buttonStyle) {
    return (
      <span className={`inline-flex min-w-0 items-center gap-3 ${className}`}>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy email address ${label} to clipboard`}
          className="btn btn-ghost btn-lg"
        >
          <span className={`grid size-6 place-items-center rounded-full border ${state === "copied" ? "border-mint text-mint-text" : "border-line-strong"}`}>
            {state === "copied" ? <Check style={{ fontSize: "0.85rem" }} /> : <Copy style={{ fontSize: "0.85rem" }} />}
          </span>
          <span className="font-mono text-[0.9rem] [overflow-wrap:anywhere]">{label}</span>
        </button>
        <span role="status" aria-live="polite" className="text-sm text-mint-text">
          {state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C" : ""}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex min-w-0 items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label} to clipboard`}
        title="Copy to clipboard"
        className="u-link min-w-0 font-sans text-left text-ink-soft [overflow-wrap:anywhere] hover:text-ink"
      >
        {label}
      </button>
      {withIcon ? (
        <button
          type="button"
          onClick={copy}
          aria-hidden="true"
          tabIndex={-1}
          className={`grid size-7 place-items-center rounded-full border border-line text-ink-soft transition-colors ${state === "copied" ? "border-mint text-mint-text" : "hover:text-ink"}`}
        >
          {state === "copied" ? <Check style={{ fontSize: "0.9rem" }} /> : <Copy style={{ fontSize: "0.9rem" }} />}
        </button>
      ) : null}
      <span role="status" aria-live="polite" className="text-xs text-mint-text">
        {state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C" : ""}
      </span>
    </span>
  );
}

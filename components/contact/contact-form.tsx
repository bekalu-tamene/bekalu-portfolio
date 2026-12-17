"use client";

import { useState } from "react";

/**
 * ContactForm -- the one interactive component on the site (Phase 3).
 *
 * Design decisions:
 *   - The site is static (no backend, spec s14: no unnecessary
 *     backend). A contact form needs a destination; the honest
 *     zero-infrastructure option is composing a mail: URL with the
 *     visitor's own mail client. Phase 7 (deployment) may swap the
 *     submit handler for a server route or a form service -- the
 *     component's surface stays the same.
 *   - Native HTML validation (required, type=email) -- no JS
 *     validation library for four fields.
 *   - Underline inputs (.field-line): the site's form language.
 */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact — ${name || "new message"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-xl space-y-8">
      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono text-xs uppercase tracking-widest text-muted"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field-line mt-1"
        />
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono text-xs uppercase tracking-widest text-muted"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          autoComplete="email"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="field-line mt-1"
        />
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs uppercase tracking-widest text-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="field-line mt-1 resize-y"
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded-card bg-gold px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
        >
          Compose message
        </button>
        {sent ? (
          <p className="font-mono text-xs text-muted" role="status">
            Your mail client should have opened with the message ready.
          </p>
        ) : null}
      </div>
    </form>
  );
}

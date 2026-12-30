"use client";

import { useState } from "react";

/**
 * ContactForm — composes an email in the visitor's own mail client. The site
 * is static (no backend, no form service, nothing leaves the page), so this
 * is the honest zero-infrastructure path: nothing is sent anywhere.
 */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "opened" | "failed">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`${name || "New message"} · via portfolio`);
    const body = encodeURIComponent(`${message}\n\n${name}${from ? ` (${from})` : ""}`);
    try {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("opened");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="kicker">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field mt-2"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="kicker">
            Your email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="field mt-2"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="kicker">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="A few lines about the role, the system or the problem you have in mind…"
          className="field mt-2 resize-y"
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          Compose message
        </button>
        <p role="status" className="text-sm text-ink-soft">
          {status === "opened"
            ? "Your mail client should have opened with the message ready to send."
            : status === "failed"
              ? "Your browser blocked the mail client. Copy the email address and write directly."
              : "Opens your mail app; nothing is sent until you press send."}
        </p>
      </div>
    </form>
  );
}

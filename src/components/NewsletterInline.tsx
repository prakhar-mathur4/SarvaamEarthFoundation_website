// Inline newsletter signup — email + submit, with privacy micro-copy.

"use client";

import { useState } from "react";

export default function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok">("idle");

  // NOTE: no backend wired. Would POST to a mailing service (e.g. Mailchimp) in production.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("ok");
    setEmail("");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <div className="max-w-xl">
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
        <label className="sr-only" htmlFor="newsletter-email">
          Email
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 px-5 py-3 rounded-full bg-white border border-line focus:border-brand"
        />
        <button type="submit" className="btn-primary">
          Subscribe
        </button>
      </form>
      <p className="mt-3 text-xs text-mute">
        One email a month. No spam, ever. See our{" "}
        <a href="/privacy" className="underline">
          privacy policy
        </a>
        .
      </p>
      {status === "ok" && (
        <p className="mt-3 text-sm text-accent" role="status">
          Thank you — you're on the list.
        </p>
      )}
    </div>
  );
}

// Inline newsletter signup — email + submit, with privacy micro-copy.
// Saves the address to the team's Google Sheet via /api/newsletter.

"use client";

import { useState } from "react";

export default function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  // Honeypot: hidden from people, filled by bots. The API drops submissions that have it.
  const [website, setWebsite] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !result?.ok) {
        setError(result?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("ok");
      setEmail("");
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
      setStatus("error");
    }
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
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "sending") setStatus("idle");
          }}
          placeholder="you@example.com"
          className="flex-1 px-5 py-3 rounded-full bg-white border border-line focus:border-brand"
        />
        <div className="hidden" aria-hidden>
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? "Subscribing…" : "Subscribe"}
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
      {status === "error" && (
        <p className="mt-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// Lead form for CSR partnership enquiries.

"use client";

import { useState } from "react";
import { focusAreas } from "@/content/focusAreas";

export default function CSRLeadForm() {
  const [state, setState] = useState({
    name: "",
    company: "",
    designation: "",
    email: "",
    phone: "",
    interest: focusAreas[0].slug,
    budget: "₹10L – ₹50L",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  // Honeypot: hidden from people, filled by bots. The API drops submissions that have it.
  const [website, setWebsite] = useState("");

  // Saves the enquiry to the team's Google Sheet via /api/csr-lead.
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/csr-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...state,
          // Send the readable focus-area name, not its slug.
          interest: focusAreas.find((f) => f.slug === state.interest)?.title ?? state.interest,
          website,
        }),
      });
      const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !result?.ok) {
        setError(result?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-accent/10 text-accent flex items-center justify-center font-display text-2xl">
          ✓
        </div>
        <h3 className="mt-5 font-display text-3xl">Thank you.</h3>
        <p className="mt-3 text-mute max-w-md mx-auto">
          Our partnerships team will come back to you within two business days with a tailored partnership deck.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-white p-6 md:p-10 space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Your name" value={state.name} onChange={(v) => setState({ ...state, name: v })} required />
        <Field label="Company" value={state.company} onChange={(v) => setState({ ...state, company: v })} required />
        <Field label="Designation" value={state.designation} onChange={(v) => setState({ ...state, designation: v })} />
        <Field label="Work email" type="email" value={state.email} onChange={(v) => setState({ ...state, email: v })} required />
        <Field label="Phone" type="tel" value={state.phone} onChange={(v) => setState({ ...state, phone: v })} />
        <Select
          label="Interested in"
          value={state.interest}
          onChange={(v) => setState({ ...state, interest: v })}
          options={focusAreas.map((f) => ({ label: f.title, value: f.slug }))}
        />
        <Select
          label="Indicative budget"
          value={state.budget}
          onChange={(v) => setState({ ...state, budget: v })}
          options={[
            { label: "₹10L – ₹50L", value: "₹10L – ₹50L" },
            { label: "₹50L – ₹1 Cr", value: "₹50L – ₹1 Cr" },
            { label: "₹1 Cr – ₹5 Cr", value: "₹1 Cr – ₹5 Cr" },
            { label: "₹5 Cr+", value: "₹5 Cr+" },
            { label: "Not sure yet", value: "Not sure yet" },
          ]}
        />
      </div>
      <TextArea label="Tell us a bit more" value={state.message} onChange={(v) => setState({ ...state, message: v })} />
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
        {sending ? "Sending…" : "Start the conversation"}
      </button>
    </form>
  );
}

function Field({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-line bg-white"
      />
    </label>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { label: string; value: string }[] }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-line bg-white">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} className="w-full px-4 py-3 rounded-xl border border-line bg-white" />
    </label>
  );
}

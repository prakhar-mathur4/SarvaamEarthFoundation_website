// Contact enquiry form.

"use client";

import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "General",
    message: "",
  });
  const [sent, setSent] = useState(false);

  // NOTE: no backend wired. Would POST to an email service in production.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-accent/10 text-accent flex items-center justify-center font-display text-2xl">
          ✓
        </div>
        <h3 className="mt-5 font-display text-3xl">Message received.</h3>
        <p className="mt-3 text-mute max-w-md mx-auto">
          Thank you, {state.name || "friend"}. Someone from our team will come back to you within two business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-white p-6 md:p-10 space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Your name" value={state.name} onChange={(v) => setState({ ...state, name: v })} required />
        <Field label="Email" type="email" value={state.email} onChange={(v) => setState({ ...state, email: v })} required />
        <Field label="Phone" type="tel" value={state.phone} onChange={(v) => setState({ ...state, phone: v })} />
        <label className="block">
          <span className="eyebrow block mb-2">Topic</span>
          <select
            value={state.topic}
            onChange={(e) => setState({ ...state, topic: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-line bg-white"
          >
            <option>General</option>
            <option>Donations</option>
            <option>Media & press</option>
            <option>CSR & partnerships</option>
            <option>Volunteer & fellowship</option>
            <option>Grievance redressal</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="eyebrow block mb-2">Message</span>
        <textarea
          value={state.message}
          onChange={(e) => setState({ ...state, message: e.target.value })}
          rows={5}
          required
          className="w-full px-4 py-3 rounded-xl border border-line bg-white"
        />
      </label>
      <button type="submit" className="btn-primary w-full">
        Send message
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

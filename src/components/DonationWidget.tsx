// Full donation widget: cadence toggle, amount chips, cause, donor details, 80G, success state.

"use client";

import { useState } from "react";
import { QrCode, Lock } from "lucide-react";
import { focusAreas } from "@/content/focusAreas";

const PRESET_ONE_TIME = [500, 1000, 2500, 5000, 10000];
const PRESET_MONTHLY = [300, 600, 1200, 2500, 5000];

const WHAT_IT_UNLOCKS: Record<number, string> = {
  500: "Learning kit for 1 child",
  600: "Nutrition counselling for 1 mother",
  1000: "1 month of books for a child",
  1200: "1 month of community health visits",
  2500: "1 adolescent skilling bootcamp seat",
  5000: "1 season of natural farming inputs for a smallholder",
  10000: "1 month of a community health worker's stipend",
  300: "1 week of library access for 4 children",
};

export default function DonationWidget() {
  const [cadence, setCadence] = useState<"onetime" | "monthly">("onetime");
  const [amount, setAmount] = useState<number>(1000);
  const [custom, setCustom] = useState("");
  const [cause, setCause] = useState("where-needed-most");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pan, setPan] = useState("");
  const [address, setAddress] = useState("");
  const [want80G, setWant80G] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const presets = cadence === "monthly" ? PRESET_MONTHLY : PRESET_ONE_TIME;

  // NOTE: Razorpay/Cashfree integration goes here. For MVP we just show a confirmation state.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-accent/10 text-accent flex items-center justify-center font-display text-2xl">
          ✓
        </div>
        <h3 className="mt-5 font-display text-3xl">Thank you, {name || "friend"}.</h3>
        <p className="mt-3 text-mute max-w-md mx-auto">
          This is a preview of the donation flow. In production, you would now be redirected to the payment gateway to
          complete your {cadence === "monthly" ? "monthly" : "one-time"} contribution of ₹{(custom ? Number(custom) : amount).toLocaleString("en-IN")}.
        </p>
        <button className="mt-6 btn-ghost" onClick={() => setSubmitted(false)}>
          Reset form
        </button>
      </div>
    );
  }

  const finalAmount = Number(custom) || amount;
  const unlock = WHAT_IT_UNLOCKS[finalAmount];

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-white p-6 md:p-10 space-y-8">
      <div className="inline-flex rounded-full border border-line p-1 text-sm">
        {(["onetime", "monthly"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCadence(c)}
            className={`px-5 py-2 rounded-full transition ${
              cadence === c ? "bg-ink text-ivory" : "text-mute hover:text-ink"
            }`}
          >
            {c === "onetime" ? "One-time" : "Monthly"}
          </button>
        ))}
      </div>

      <div>
        <div className="eyebrow mb-3">Choose an amount</div>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setAmount(p);
                setCustom("");
              }}
              className={`px-5 py-2.5 rounded-full border text-sm font-medium transition ${
                amount === p && !custom
                  ? "bg-brand text-white border-brand"
                  : "bg-white border-line hover:border-ink"
              }`}
            >
              ₹{p.toLocaleString("en-IN")}
            </button>
          ))}
          <div className="flex items-center gap-2 border border-line rounded-full pl-4 pr-1 py-1">
            <span className="text-mute text-sm">₹</span>
            <input
              value={custom}
              onChange={(e) => setCustom(e.target.value.replace(/\D/g, ""))}
              placeholder="Custom"
              inputMode="numeric"
              className="w-24 bg-transparent py-1.5 text-sm focus:outline-none"
            />
          </div>
        </div>
        {unlock && (
          <p className="mt-3 text-sm text-accent">₹{finalAmount.toLocaleString("en-IN")} = {unlock}</p>
        )}
      </div>

      <div>
        <label className="eyebrow mb-3 block" htmlFor="cause">
          Allocate to
        </label>
        <select
          id="cause"
          value={cause}
          onChange={(e) => setCause(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-line bg-white"
        >
          <option value="where-needed-most">Where it's needed most</option>
          {focusAreas.map((f) => (
            <option key={f.slug} value={f.slug}>
              {f.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Full name" value={name} onChange={setName} required />
        <Field label="Email" value={email} onChange={setEmail} required type="email" />
        <Field label="Phone" value={phone} onChange={setPhone} required type="tel" />
        <Field label="PAN (for 80G receipt)" value={pan} onChange={setPan} />
        <div className="md:col-span-2">
          <Field label="Address" value={address} onChange={setAddress} textarea />
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm text-ink">
        <input
          type="checkbox"
          checked={want80G}
          onChange={(e) => setWant80G(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-line text-brand focus:ring-brand"
        />
        <span>I'd like to receive an 80G tax-exemption receipt for this contribution.</span>
      </label>

      <button type="submit" className="btn-primary w-full text-base py-4">
        <Lock className="h-4 w-4" aria-hidden />
        Contribute ₹{finalAmount.toLocaleString("en-IN")} {cadence === "monthly" && "/ month"}
      </button>

      <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-line">
        <div className="flex gap-4 items-start">
          <div className="h-16 w-16 rounded-lg bg-warm flex items-center justify-center text-brand shrink-0">
            <QrCode className="h-7 w-7" aria-hidden />
          </div>
          <div className="text-sm">
            <div className="font-medium">Pay via UPI</div>
            <p className="text-mute mt-1">Scan this QR with any UPI app. VPA: demo@demon.</p>
          </div>
        </div>
        <div className="text-sm">
          <div className="font-medium">International (FCRA)</div>
          <p className="text-mute mt-1">
            Overseas donors can contribute via our FCRA-designated account. Write to{" "}
            <a href="mailto:donate@sarvaamearthfoundation.org" className="underline">
              donate@sarvaamearthfoundation.org
            </a>{" "}
            for details.
          </p>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-line bg-white"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full px-4 py-3 rounded-xl border border-line bg-white"
        />
      )}
    </label>
  );
}

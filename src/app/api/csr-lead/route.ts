// Receives CSR partnership enquiries and appends them to the Google Sheet ("CSR Leads" tab).

import { NextResponse } from "next/server";
import { appendToSheet, EMAIL_PATTERN } from "@/lib/sheets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FIELDS = ["name", "company", "designation", "email", "phone", "interest", "budget", "message"] as const;
const REQUIRED = ["name", "company", "email"] as const;
const MAX_LENGTH = 2000;

type Lead = Record<(typeof FIELDS)[number], string>;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const lead = {} as Lead;
  for (const field of FIELDS) {
    const value = body[field];
    lead[field] = typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
  }

  for (const field of REQUIRED) {
    if (!lead[field]) {
      return NextResponse.json({ ok: false, error: `Please fill in your ${field}.` }, { status: 400 });
    }
  }
  if (!EMAIL_PATTERN.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const result = await appendToSheet("csr-lead", lead);
  if (result.ok) return NextResponse.json({ ok: true });
  if (result.reason === "not-configured") {
    return NextResponse.json({ ok: false, error: "The form is not set up yet. Please call or email us." }, { status: 503 });
  }
  return NextResponse.json({ ok: false, error: "We could not save your enquiry. Please try again." }, { status: 502 });
}

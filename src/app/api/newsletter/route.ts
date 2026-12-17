// Receives newsletter signups and appends them to the Google Sheet ("Newsletter" tab).

import { NextResponse } from "next/server";
import { appendToSheet, EMAIL_PATTERN } from "@/lib/sheets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const result = await appendToSheet("newsletter", { email });
  if (result.ok) return NextResponse.json({ ok: true });
  if (result.reason === "not-configured") {
    return NextResponse.json({ ok: false, error: "Signup is not set up yet. Please try again later." }, { status: 503 });
  }
  return NextResponse.json({ ok: false, error: "We could not save your email. Please try again." }, { status: 502 });
}

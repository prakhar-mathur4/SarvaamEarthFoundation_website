// Child Protection Policy — placeholder copy.

import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Child Protection Policy" };

export default function ChildProtectionPage() {
  return (
    <PolicyPage title="Child Protection Policy" effective="1 January 2026">
      <p>
        A substantial part of Sarvaam's work is with and for children. This policy sets out the standards every team
        member, volunteer, partner and consultant is expected to follow.
      </p>
      <h2 className="font-display text-2xl">1. Guiding principles</h2>
      <p>Zero tolerance for abuse. Best interests of the child at every decision. Age-appropriate consent and dignity.</p>
      <h2 className="font-display text-2xl">2. Mandatory conduct</h2>
      <p>
        Background checks for every field-facing role. Two-person rule in direct interactions with children. Training in
        child protection at induction and annually thereafter.
      </p>
      <h2 className="font-display text-2xl">3. Reporting</h2>
      <p>
        Any concern can be reported in confidence to our Child Protection Officer at <a href="mailto:grievance@sarvaamearthfoundation.org">grievance@sarvaamearthfoundation.org</a>. We act within 24 hours.
      </p>
    </PolicyPage>
  );
}

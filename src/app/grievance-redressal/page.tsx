// Grievance redressal policy — placeholder copy.

import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Grievance Redressal" };

export default function GrievancePage() {
  return (
    <PolicyPage title="Grievance Redressal" effective="1 January 2026">
      <p>
        Sarvaam Earth Foundation takes every concern seriously. This page tells you how to raise a grievance and what
        happens after you do.
      </p>
      <h2 className="font-display text-2xl">1. How to raise a concern</h2>
      <p>
        Write to our Grievance Officer at <a href="mailto:grievance@sarvaamearthfoundation.org">grievance@sarvaamearthfoundation.org</a> or post to our head office. Please include your name, contact information and a description of the concern.
      </p>
      <h2 className="font-display text-2xl">2. What happens next</h2>
      <p>
        We acknowledge every grievance within 48 hours and aim to resolve it within 15 working days. Complex matters may
        take longer, in which case we will provide an interim update.
      </p>
      <h2 className="font-display text-2xl">3. Grievance Officer</h2>
      <p>
        Ms. Reema Jacob, Grievance Officer, Sarvaam Earth Foundation, E-698, Nakul Path, Lal Kothi
        Scheme, Gandhi Nagar, Jaipur-302015. +91 74109 59555.
      </p>
    </PolicyPage>
  );
}

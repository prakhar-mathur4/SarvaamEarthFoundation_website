// Privacy policy — placeholder copy.

import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy" effective="1 January 2026">
      <h2 className="font-display text-2xl">1. Our commitment</h2>
      <p>
        Sarvaam Earth Foundation is committed to protecting the personal information of our donors, volunteers, partners
        and beneficiaries. This policy explains what information we collect, how we use it, and the rights you have.
      </p>
      <h2 className="font-display text-2xl">2. Information we collect</h2>
      <p>
        We collect information you voluntarily provide — for example, your name, email, phone, PAN and address when you
        donate or apply for a role. We also collect limited anonymised analytics about how our website is used.
      </p>
      <h2 className="font-display text-2xl">3. How we use information</h2>
      <p>
        Your information is used solely to process donations, issue 80G receipts, respond to your enquiries and share
        programme updates if you have consented. We do not sell your data.
      </p>
      <h2 className="font-display text-2xl">4. Your rights</h2>
      <p>
        You may request access to, correction or deletion of your personal information at any time by writing to
        <a href="mailto:grievance@sarvaamearthfoundation.org"> grievance@sarvaamearthfoundation.org</a>.
      </p>
      <h2 className="font-display text-2xl">5. Updates</h2>
      <p>This policy may be updated from time to time. Material changes will be communicated on this page.</p>
    </PolicyPage>
  );
}

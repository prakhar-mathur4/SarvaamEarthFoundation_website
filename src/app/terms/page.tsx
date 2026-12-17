// Terms of use — placeholder copy.

import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <PolicyPage title="Terms of Use" effective="1 January 2026">
      <p>
        By accessing this website you agree to these Terms. If you do not agree, please do not use the site.
      </p>
      <h2 className="font-display text-2xl">1. Content</h2>
      <p>All content on this site — including text, images, data and reports — is owned by Sarvaam Earth Foundation unless otherwise stated. You may share content with attribution, for non-commercial purposes.</p>
      <h2 className="font-display text-2xl">2. Donations</h2>
      <p>Donations are processed via secure third-party payment gateways. Transactions are subject to the gateway's terms in addition to ours.</p>
      <h2 className="font-display text-2xl">3. Limitation</h2>
      <p>The site is provided "as is". We work hard to keep it accurate but do not warrant that it is error-free or always available.</p>
      <h2 className="font-display text-2xl">4. Jurisdiction</h2>
      <p>These Terms are governed by the laws of India and subject to the jurisdiction of courts in Jaipur, Rajasthan.</p>
    </PolicyPage>
  );
}

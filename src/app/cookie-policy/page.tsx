// Cookie policy — placeholder copy.

import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiePage() {
  return (
    <PolicyPage title="Cookie Policy" effective="1 January 2026">
      <p>
        Our website uses a minimal set of cookies to help it work, measure performance and remember your preferences.
      </p>
      <h2 className="font-display text-2xl">1. What cookies we use</h2>
      <p>Strictly necessary cookies for site functionality and anonymised analytics cookies to help us understand what content is useful. We do not run advertising cookies.</p>
      <h2 className="font-display text-2xl">2. Managing cookies</h2>
      <p>You can disable cookies in your browser settings. Doing so may limit some functionality on the site.</p>
    </PolicyPage>
  );
}

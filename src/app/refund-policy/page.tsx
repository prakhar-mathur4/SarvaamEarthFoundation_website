// Refund & cancellation policy — placeholder copy.

import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Refund Policy" };

export default function RefundPage() {
  return (
    <PolicyPage title="Refund & Cancellation Policy" effective="1 January 2026">
      <p>
        All donations made to Sarvaam Earth Foundation are voluntary and treated as final. We appreciate that in some
        cases an error may occur. This policy explains what you can expect.
      </p>
      <h2 className="font-display text-2xl">1. Erroneous donations</h2>
      <p>
        In case of an accidental duplicate or wrong-amount donation, write to <a href="mailto:donate@sarvaamearthfoundation.org">donate@sarvaamearthfoundation.org</a> within 7 days of the transaction with the relevant details. We will process eligible refunds within 10 business days.
      </p>
      <h2 className="font-display text-2xl">2. Monthly giving cancellation</h2>
      <p>You can cancel a recurring monthly donation at any time by writing to our donations team. The cancellation will take effect from the next billing cycle.</p>
      <h2 className="font-display text-2xl">3. 80G receipts</h2>
      <p>
        If a donation has already been reported in a 80G receipt, we may issue an amended receipt where feasible.
      </p>
    </PolicyPage>
  );
}

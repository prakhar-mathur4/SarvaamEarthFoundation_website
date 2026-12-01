// Donate — full donation flow per Section 7.3 of the brief.

import type { Metadata } from "next";
import Section from "@/components/Section";
import Container from "@/components/Container";
import DonationWidget from "@/components/DonationWidget";
import BadgeStrip from "@/components/BadgeStrip";
import FAQAccordion from "@/components/FAQAccordion";
import { Heart, Receipt, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Sarvaam Earth Foundation's work across education, healthcare, livelihoods, women empowerment, environment and grassroots institutions. 80G tax exemption. Every rupee tracked.",
};

const faqs = [
  {
    question: "Is my donation tax-deductible?",
    answer:
      "Yes. Sarvaam Earth Foundation holds a valid 80G certificate under the Income Tax Act. Donations to us are eligible for 50% tax deduction. You will receive a receipt within 48 hours of your contribution, and a consolidated statement at the end of the financial year.",
  },
  {
    question: "How is my money used?",
    answer:
      "Over 92% of every rupee reaches programme delivery. The remainder covers audit, compliance and essential overheads. You can specify which focus area your donation supports, and we publish a programme-wise fund utilisation report every quarter in our transparency hub.",
  },
  {
    question: "Can I make a recurring monthly donation?",
    answer:
      "Yes. Monthly givers power the most important part of our work — the part that requires year-after-year predictability, like health worker stipends and community library operations. You can cancel at any time.",
  },
  {
    question: "What is the refund policy?",
    answer:
      "Donations are generally final. In case of a demonstrable error (e.g. accidental duplicate transaction), write to donate@sarvaamearthfoundation.org within 7 days and we will process a refund within 10 business days. Full policy at /refund-policy.",
  },
  {
    question: "Can I donate from outside India?",
    answer:
      "Yes. Sarvaam holds a valid FCRA registration (231660000). Please write to donate@sarvaamearthfoundation.org and we will share our FCRA-designated banking details and compliance documents.",
  },
  {
    question: "Do you issue donation receipts in physical form?",
    answer:
      "We issue digital receipts by default, delivered to your registered email. Physical receipts can be requested at the time of donation or by writing to us.",
  },
];

export default function DonatePage() {
  return (
    <>
      <Section tone="warm" size="tight">
        <Container className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <div className="eyebrow mb-4">Donate</div>
            <h1 className="font-display text-hero tracking-tight leading-tight">
              Your contribution funds direct impact in a village.
            </h1>
            <p className="mt-6 text-lg text-mute leading-relaxed">
              Sarvaam Earth Foundation works alongside communities across 12 Indian states. Every rupee you give is
              tracked, reported and tax-deductible under 80G. You choose where it goes.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Heart, text: "92% of every rupee reaches programme delivery." },
                { icon: Receipt, text: "80G receipt issued within 48 hours of your contribution." },
                { icon: ShieldCheck, text: "Independently audited every year, published in full." },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <item.icon className="h-5 w-5 text-brand mt-0.5" aria-hidden />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <DonationWidget />
        </Container>
      </Section>

      <Section tone="ivory" size="tight">
        <Container>
          <div className="eyebrow mb-3">Trust & compliance</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-8 max-w-2xl">
            Your donation is protected by every certification that matters.
          </h2>
          <BadgeStrip />
        </Container>
      </Section>

      <Section tone="warm">
        <Container className="max-w-4xl">
          <div className="eyebrow mb-3">Frequently asked</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-8">Questions people usually ask.</h2>
          <FAQAccordion items={faqs} />
        </Container>
      </Section>
    </>
  );
}

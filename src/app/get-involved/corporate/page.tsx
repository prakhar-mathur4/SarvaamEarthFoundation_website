// Corporate / CSR partnerships — per Section 7.4.

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import LogoWall from "@/components/LogoWall";
import CSRLeadForm from "./CSRLeadForm";
import { Building2, BarChart3, FileCheck, Globe2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate & CSR Partnerships",
  description: "Partner with Sarvaam Earth Foundation on CSR programmes across education, healthcare, livelihoods, women empowerment and environment.",
};

const offerings = [
  {
    icon: Building2,
    title: "Programme deployment",
    description: "End-to-end deployment of ready-to-run programmes across any of our six focus areas.",
  },
  {
    icon: Globe2,
    title: "Geography co-investment",
    description: "Anchor a state or district — we will run the programme and attribute impact back to you.",
  },
  {
    icon: BarChart3,
    title: "Impact measurement",
    description: "Independent, third-party impact assessments as part of every partnership of ₹1 Cr+.",
  },
  {
    icon: FileCheck,
    title: "Compliance & reporting",
    description: "CSR-1 ready. We file every statutory report so your legal and finance teams don't have to.",
  },
];

export default function CorporatePage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Corporate & CSR"
        title="A partner that respects your time, your board, and your ESG commitments."
        subtitle="Since 2020, we've partnered with 20+ Indian and multinational companies to deploy over ₹120 Cr in programmatic spending."
        primary={{ label: "Download partnership deck", href: "#" }}
      />

      <Section tone="ivory">
        <Container>
          <div className="eyebrow mb-3">Why partner with Sarvaam</div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-10 max-w-2xl">
            Boardroom-grade reporting. Village-grade delivery.
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {offerings.map((o) => (
              <div key={o.title} className="border border-line rounded-2xl p-8 bg-white flex gap-5">
                <div className="h-11 w-11 rounded-full bg-warm text-brand flex items-center justify-center shrink-0">
                  <o.icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-xl">{o.title}</h3>
                  <p className="mt-2 text-mute leading-relaxed">{o.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="warm" size="tight">
        <Container className="mb-10">
          <div className="text-center">
            <div className="eyebrow mb-3">Partners we've worked with</div>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight">
              In good company.
            </h2>
          </div>
        </Container>
        <LogoWall />
      </Section>

      <Section tone="ivory">
        <Container className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <div className="eyebrow mb-3">Start a conversation</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-tight">
              Tell us a little. We'll come back to you in two business days.
            </h2>
            <p className="mt-6 text-lg text-mute leading-relaxed">
              Our partnerships team will share a tailored deck, a sample MoU and references from existing partners
              working in the sector or geography you are interested in.
            </p>
          </div>
          <CSRLeadForm />
        </Container>
      </Section>
    </>
  );
}

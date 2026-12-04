// Where We Work — interactive India map + per-state links.

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import IndiaMap from "@/components/IndiaMap";
import CTABand from "@/components/CTABand";
import { states } from "@/content/states";

export const metadata: Metadata = {
  title: "Where We Work",
  description: "Sarvaam Earth Foundation works across 12 Indian states — from Bihar and Jharkhand to Karnataka and Assam.",
};

export default function WhereWeWorkPage() {
  const totalDistricts = states.reduce((a, s) => a + s.districts, 0);
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1768052271115-3a01d2b042b9?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Where we work"
        title="Twelve states. Fifty districts. One hundred and fifty villages."
        subtitle="Our footprint is deliberately narrow and deep. We go to a district when we are invited, and we don't leave until the work can be run by someone local."
      />

      <Section tone="ivory" size="tight">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
            <Stat label="States" value={states.length.toString()} />
            <Stat label="Districts" value={totalDistricts.toString()} />
            <Stat label="Villages" value="150+" />
            <Stat label="Field offices" value="22" />
          </div>
          <IndiaMap />
        </Container>
      </Section>

      <CTABand
        eyebrow="Partner with us"
        title="Interested in supporting work in your home state?"
        subtitle="We work with state governments, district administrations and local institutions. Let's talk."
        cta={{ label: "Get in touch", href: "/get-involved/corporate" }}
        tone="ink"
      />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-6">
      <div className="font-display text-5xl tracking-tight">{value}</div>
      <div className="mt-2 text-xs uppercase tracking-widest text-mute">{label}</div>
    </div>
  );
}

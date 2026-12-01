// What We Do — index of all focus areas.

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import ProgramCard from "@/components/ProgramCard";
import CTABand from "@/components/CTABand";
import { focusAreas } from "@/content/focusAreas";

export const metadata: Metadata = {
  title: "What We Do",
  description: "Six focus areas, one theory of change: education, healthcare, livelihoods, women empowerment, environment and grassroots institutions.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2000&auto=format&fit=crop"
        eyebrow="What we do"
        title="Six focus areas. One theory of change."
        subtitle="We work where the needs intersect — because education without health, or livelihoods without institutions, don't hold. Our programmes are designed to reinforce each other."
      />
      <Section tone="ivory">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area) => (
              <ProgramCard key={area.slug} area={area} />
            ))}
          </div>
        </Container>
      </Section>
      <CTABand
        eyebrow="Fund the work"
        title="Back one of our focus areas, directly."
        subtitle="Allocate your contribution to a programme, state or specific initiative. Every rupee is tracked."
        cta={{ label: "Donate", href: "/donate" }}
      />
    </>
  );
}

// What We Do — index of all focus areas.

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import ProgramCard from "@/components/ProgramCard";
import CTABand from "@/components/CTABand";
import { focusAreas } from "@/content/focusAreas";
import { DONATE_ENABLED } from "@/content/site";

export const metadata: Metadata = {
  title: "What We Do",
  description: "Six focus areas, one theory of change: education, healthcare, livelihoods, women empowerment, environment and grassroots institutions.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1616610269931-04d58b579ddf?q=80&w=2000&auto=format&fit=crop"
        eyebrow="What we do"
        title="Six focus areas. One theory of change."
        subtitle="We work where the needs intersect — because education without health, or livelihoods without institutions, don't hold. Our programmes are designed to reinforce each other."
      />
      <Section tone="ivory">
        <Container>
          {/* Mobile: swipeable horizontal row. md+: grid. */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 no-scrollbar -mx-5 px-5 pb-2 sm:-mx-6 sm:px-6 sm:scroll-px-6 [&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[46%] md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:[&>*]:w-auto lg:grid-cols-3">
            {/* Links to the focus-area detail pages are off for now; drop linked={false} to restore. */}
            {focusAreas.map((area) => (
              <ProgramCard key={area.slug} area={area} linked={false} />
            ))}
          </div>
        </Container>
      </Section>
      {DONATE_ENABLED && (
      <CTABand
        eyebrow="Fund the work"
        title="Back one of our focus areas, directly."
        subtitle="Allocate your contribution to a programme, state or specific initiative. Every rupee is tracked."
        cta={{ label: "Donate", href: "/donate" }}
      />
      )}
    </>
  );
}

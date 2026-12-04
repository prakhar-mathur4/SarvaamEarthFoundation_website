// Volunteer / Fellowship landing.

import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import QuoteBlock from "@/components/QuoteBlock";
import { MapPin, Clock, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Volunteer & Fellowship",
  description: "Join Sarvaam Earth Foundation as a volunteer or fellow. Apply for in-field, in-person and remote roles across our six focus areas.",
};

const roles = [
  {
    title: "Community Health Research Associate",
    location: "Jharkhand (Ranchi, Dumka)",
    commitment: "6 months, residential",
    kind: "Fellowship",
  },
  {
    title: "Classroom Observer, Shiksha Setu",
    location: "Bihar, Uttar Pradesh",
    commitment: "3 months, field-based",
    kind: "Fellowship",
  },
  {
    title: "Pro-bono Legal Support",
    location: "Remote",
    commitment: "~6 hours a week",
    kind: "Volunteer",
  },
  {
    title: "Content & Editorial (English/Hindi)",
    location: "Remote",
    commitment: "~8 hours a week",
    kind: "Volunteer",
  },
  {
    title: "Data & Analytics Support",
    location: "Remote",
    commitment: "~6 hours a week",
    kind: "Volunteer",
  },
  {
    title: "Grassroots Enterprise Mentor",
    location: "Rajasthan, Madhya Pradesh",
    commitment: "2–4 field visits a year",
    kind: "Volunteer",
  },
];

export default function VolunteerPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1707721690544-781fe6ede937?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Volunteer & Fellowship"
        title="The best way to understand this work is to do some of it."
        subtitle="Roles span field-based fellowships, remote skilled volunteering and in-person mentorship. We are hiring year-round."
        primary={{ label: "Apply", href: "/contact" }}
      />

      <Section tone="ivory">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Open roles</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">Where we need you right now.</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {roles.map((r) => (
              <div key={r.title} className="grid md:grid-cols-5 gap-4 py-6 items-center">
                <div className="md:col-span-2">
                  <h3 className="font-display text-xl">{r.title}</h3>
                  <span className="mt-1 inline-block text-xs text-brand font-medium uppercase tracking-widest">
                    {r.kind}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-mute">
                  <MapPin className="h-4 w-4" aria-hidden />
                  {r.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-mute">
                  <Clock className="h-4 w-4" aria-hidden />
                  {r.commitment}
                </div>
                <div className="flex md:justify-end">
                  <Link href="/contact" className="btn-ghost">
                    <Briefcase className="h-4 w-4" aria-hidden />
                    Apply
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <QuoteBlock
            quote="I came in as a fellow thinking I would help. I left understanding how much the villages were teaching me instead."
            author="Reshma Iyer"
            role="Sarvaam Fellowship, Cohort 2023"
          />
        </Container>
      </Section>
    </>
  );
}

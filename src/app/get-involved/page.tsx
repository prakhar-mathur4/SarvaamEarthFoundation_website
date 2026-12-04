// Get Involved index — four routes in.

import type { Metadata } from "next";
import Link from "next/link";
import { HeartHandshake, Building2, Users, GraduationCap } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Donate, partner, volunteer or apply for a fellowship at Sarvaam Earth Foundation.",
};

const cards = [
  {
    icon: HeartHandshake,
    title: "Donate",
    excerpt: "Fund direct impact. One-time, monthly, or for a specific focus area.",
    href: "/donate",
    cta: "Donate now",
  },
  {
    icon: Building2,
    title: "Corporate / CSR",
    excerpt: "Multi-year partnerships for Indian and global corporates.",
    href: "/get-involved/corporate",
    cta: "Partner with us",
  },
  {
    icon: Users,
    title: "Volunteer",
    excerpt: "Give your time and skills — in-field, in-person or remote.",
    href: "/get-involved/volunteer",
    cta: "Explore roles",
  },
  {
    icon: GraduationCap,
    title: "Fellowship",
    excerpt: "A two-year immersive programme for emerging development leaders.",
    href: "/get-involved/volunteer",
    cta: "Learn more",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1708592175348-e40b036b392d?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Get involved"
        title="There is more than one way to join this work."
        subtitle="Whether you have ₹500 or five years, your contribution shapes a village's trajectory. Pick a path."
      />
      <Section tone="ivory">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            {cards.map((c) => (
              <Link
                key={c.title}
                href={c.href}
                className="group border border-line rounded-3xl p-10 bg-white hover:border-brand transition flex flex-col"
              >
                <div className="h-12 w-12 rounded-full bg-warm text-brand flex items-center justify-center">
                  <c.icon className="h-6 w-6" aria-hidden />
                </div>
                <h2 className="mt-8 font-display text-3xl">{c.title}</h2>
                <p className="mt-3 text-mute leading-relaxed flex-1">{c.excerpt}</p>
                <span className="mt-6 text-brand font-medium">{c.cta} →</span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

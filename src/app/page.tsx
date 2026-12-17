// Homepage. Section numbers follow Section 6 of the brief; 4, 7, 8, 9, 11 and 13 have been removed.

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Hero from "@/components/Hero";
import ProgramCard from "@/components/ProgramCard";
import IndiaMap from "@/components/IndiaMap";
import BadgeStrip from "@/components/BadgeStrip";
import { focusAreas } from "@/content/focusAreas";
import { DONATE_ENABLED, VOLUNTEER_ENABLED } from "@/content/site";
import { cn } from "@/lib/cn";

// "Get involved" cards. Donate and Volunteer drop out while their pages are hidden.
const involvedCards = [
  DONATE_ENABLED && {
    title: "Donate",
    excerpt: "Fund direct impact on the ground. Every rupee is tracked, reported and tax-deductible under 80G.",
    cta: "Donate now",
    href: "/donate",
  },
  VOLUNTEER_ENABLED && {
    title: "Volunteer",
    excerpt: "Give your time and skills — in-field, in-person or remote. Projects open across the year.",
    cta: "Explore roles",
    href: "/get-involved/volunteer",
  },
  {
    title: "Partner",
    excerpt: "Corporate and CSR partnerships from ₹10 lakh to multi-year, multi-state commitments.",
    cta: "Partner with us",
    href: "/contact",
  },
].filter((c): c is { title: string; excerpt: string; cta: string; href: string } => Boolean(c));

export default function HomePage() {
  return (
    <>
      {/* Section 2 — Hero (Section 1 header lives in layout) */}
      <Hero
        image="https://images.unsplash.com/photo-1629872928185-171e13c8e58b?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Sarvaam Earth Foundation"
        title={<>Building a more equitable world, <em className="not-italic text-brand">one community at a time.</em></>}
        subtitle="We work alongside 150+ communities across 12 Indian states on education, healthcare, livelihoods, women empowerment, environment and grassroots institutions."
        primary={DONATE_ENABLED ? { label: "Donate Now", href: "/donate" } : { label: "Our Work", href: "/what-we-do" }}
        secondary={DONATE_ENABLED ? { label: "Our Work", href: "/what-we-do" } : undefined}
        tall
      />

      {/* Section 3 — Mission Statement */}
      <Section tone="ivory">
        <Container className="max-w-4xl text-center">
          <div className="eyebrow mb-4">Who we are</div>
          <h2 className="font-display text-3xl md:text-5xl leading-tight tracking-tight">
            We are a foundation that works with India's most underserved communities — not around them.
          </h2>
          <p className="mt-6 text-lg text-mute leading-relaxed">
            Sarvaam Earth Foundation partners with communities, panchayats and state governments to build systems
            that outlast us. We measure our work by what stays behind when we leave.
          </p>
          <Link href="/about" className="link-underline mt-8 inline-flex">
            Read our story <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Container>
      </Section>

      {/* Section 5 — Focus Areas Grid */}
      <Section tone="warm">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">What we do</div>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
                Six focus areas. One theory of change.
              </h2>
            </div>
            <Link href="/what-we-do" className="link-underline">
              View all programs <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          {/* Mobile: swipeable horizontal row. md+: grid. */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 no-scrollbar -mx-5 px-5 pb-2 sm:-mx-6 sm:px-6 sm:scroll-px-6 [&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[46%] md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:[&>*]:w-auto lg:grid-cols-3">
            {/* Links to the focus-area detail pages are off for now; drop linked={false} to restore. */}
            {focusAreas.map((area) => (
              <ProgramCard key={area.slug} area={area} linked={false} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 6 — Where We Work */}
      <Section tone="ivory">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">Where we work</div>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
                Twelve states. One hundred and fifty villages. Counting.
              </h2>
            </div>
            <Link href="/where-we-work" className="link-underline">
              Explore our footprint <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <IndiaMap />
        </Container>
      </Section>

      {/* Section 10 — Recognition & Compliance */}
      <Section tone="warm" size="tight">
        <Container>
          <div className="eyebrow mb-3">Recognition & compliance</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-10 max-w-3xl">
            Accountability is the baseline, not the finish line.
          </h2>
          <BadgeStrip />
        </Container>
      </Section>

      {/* Section 12 — Get Involved CTA Band */}
      <Section tone="brand" className="relative overflow-hidden">
        {/* Soft rings in the corner so the band is not a flat block of green. */}
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full border border-white/10" />
        <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border border-white/10" />

        {involvedCards.length === 1 ? (
          // One way in: a two-column call to action instead of a lone card.
          <Container className="relative grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
            <div>
              <div className="eyebrow mb-3 text-white/85">Get involved</div>
              <h2 className="font-display text-4xl md:text-6xl tracking-tight leading-[1.05]">Be part of this work.</h2>
              <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl leading-relaxed">
                {involvedCards[0].excerpt}
              </p>
              <Link href={involvedCards[0].href} className="mt-8 btn-white text-base px-7 py-3.5">
                {involvedCards[0].cta} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="rounded-3xl bg-white/10 border border-white/20 p-7 md:p-9 backdrop-blur-sm">
              <div className="eyebrow text-white/75">Partner with us on</div>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {focusAreas.map((area) => (
                  <li key={area.slug} className="rounded-full border border-white/30 bg-white/5 px-4 py-2 text-sm md:text-base">
                    {area.title}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        ) : (
          <Container className="relative">
            <div className="eyebrow mb-3 text-white/85">Get involved</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-3xl">
              {involvedCards.length === 2 ? "Two" : "Three"} ways to be part of this work.
            </h2>
            <div className={cn("mt-12 grid gap-6", involvedCards.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
              {involvedCards.map((c) => (
                <InvolvedCard key={c.title} {...c} />
              ))}
            </div>
          </Container>
        )}
      </Section>
    </>
  );
}

function InvolvedCard({ title, excerpt, cta, href }: { title: string; excerpt: string; cta: string; href: string }) {
  return (
    <div className="rounded-2xl bg-white/10 border border-white/20 p-8 flex flex-col text-white backdrop-blur-sm">
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-3 text-white/85 flex-1">{excerpt}</p>
      <Link href={href} className="mt-6 btn-white w-fit">
        {cta}
      </Link>
    </div>
  );
}

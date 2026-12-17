// Focus area dynamic page — Program page template from Section 7.2.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import StoryCard from "@/components/StoryCard";
import ReportCard from "@/components/ReportCard";
import CTABand from "@/components/CTABand";
import { focusAreas } from "@/content/focusAreas";
import { stories } from "@/content/stories";
import { reports } from "@/content/reports";
import { partners } from "@/content/partners";
import { DONATE_ENABLED } from "@/content/site";

export async function generateStaticParams() {
  return focusAreas.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const area = focusAreas.find((f) => f.slug === params.slug);
  if (!area) return {};
  return { title: area.title, description: area.blurb };
}

export default function FocusAreaPage({ params }: { params: { slug: string } }) {
  const area = focusAreas.find((f) => f.slug === params.slug);
  if (!area) notFound();

  const relatedStories = stories.filter((s) => s.tag.toLowerCase().includes(area.title.split(" ")[0].toLowerCase())).slice(0, 3);
  const fallbackStories = relatedStories.length ? relatedStories : stories.slice(0, 3);

  return (
    <>
      <Hero image={area.image} eyebrow="Focus area" title={area.title} subtitle={area.blurb} />

      {/* The Challenge */}
      <Section tone="ivory">
        <Container className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <div className="eyebrow mb-3">The challenge</div>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight leading-tight">
              The gap we're trying to close.
            </h2>
          </div>
          <p className="text-lg text-mute leading-relaxed">{area.challenge}</p>
        </Container>
      </Section>

      {/* Our Approach */}
      <Section tone="warm">
        <Container className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <div className="eyebrow mb-3">Our approach</div>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight leading-tight">How we work.</h2>
          </div>
          <div className="text-lg text-mute leading-relaxed space-y-4">
            <p>{area.approach}</p>
            <p>{area.description}</p>
          </div>
        </Container>
      </Section>

      {/* Key Initiatives */}
      <Section tone="ivory">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Key initiatives</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">What we run on the ground.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {area.initiatives.map((init) => (
              <div key={init.title} className="border border-line rounded-2xl p-8 bg-white">
                <h3 className="font-display text-2xl">{init.title}</h3>
                <p className="mt-3 text-mute leading-relaxed">{init.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Impact numbers */}
      <Section tone="ink">
        <Container>
          <div className="eyebrow mb-3 text-ivory/70">Impact</div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-10">The numbers, as of today.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {area.impact.map((i) => (
              <div key={i.label} className="border-t border-ivory/20 pt-6">
                <div className="font-display text-5xl tracking-tight">{i.value}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-ivory/70">{i.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Stories */}
      <Section tone="ivory">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">Stories from the ground</div>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                What this looks like in a village.
              </h2>
            </div>
            <Link href="/media" className="link-underline">
              More stories →
            </Link>
          </div>
          {/* Mobile: swipeable horizontal row. md+: grid. */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 no-scrollbar -mx-5 px-5 pb-2 sm:-mx-6 sm:px-6 sm:scroll-px-6 [&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[46%] md:mx-0 md:px-0 md:pb-0 md:grid md:gap-10 md:overflow-visible md:[&>*]:w-auto md:grid-cols-3">
            {fallbackStories.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Partners */}
      <Section tone="warm" size="tight">
        <Container>
          <div className="eyebrow mb-3">Partners for this programme</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-8">Who we work with here.</h2>
          <div className="flex flex-wrap gap-3">
            {partners.slice(0, 8).map((p) => (
              <span key={p} className="px-5 py-2 rounded-full border border-line bg-white text-sm">
                {p}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      {/* Reports */}
      <Section tone="ivory" size="tight">
        <Container>
          <div className="eyebrow mb-3">Publications</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-8">Reports from this focus area.</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {reports.slice(0, 4).map((r) => (
              <ReportCard key={r.title} report={r} />
            ))}
          </div>
        </Container>
      </Section>

      {DONATE_ENABLED && (
      <CTABand
        eyebrow="Donate"
        title={`Fund ${area.title.toLowerCase()} directly.`}
        subtitle="Allocate your contribution to this focus area. 80G receipt issued within 48 hours."
        cta={{ label: "Donate to this programme", href: "/donate" }}
      />
      )}
    </>
  );
}

// Homepage — all 14 sections from Section 6 of the brief.

import Link from "next/link";
import { ArrowRight, Calendar, FileText, Megaphone } from "lucide-react";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Hero from "@/components/Hero";
import StatCounter from "@/components/StatCounter";
import ProgramCard from "@/components/ProgramCard";
import StoryCard from "@/components/StoryCard";
import IndiaMap from "@/components/IndiaMap";
import BadgeStrip from "@/components/BadgeStrip";
import NewsletterInline from "@/components/NewsletterInline";
import { focusAreas } from "@/content/focusAreas";
import { stories } from "@/content/stories";
import { headlineStats } from "@/content/stats";
import { press } from "@/content/press";
import { blog } from "@/content/blog";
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
    href: "/get-involved/corporate",
  },
].filter((c): c is { title: string; excerpt: string; cta: string; href: string } => Boolean(c));

// Links out of "Stories of change" and "Latest from Sarvaam" (cards and "view all") are off for now.
// Set to true to restore.
const STORY_AND_UPDATE_LINKS_ENABLED = false;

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

      {/* Section 4 — Impact Counters */}
      <Section tone="warm" size="tight">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">Our impact</div>
              <h2 className="font-display text-3xl md:text-4xl tracking-tight">By the numbers</h2>
            </div>
            <p className="text-mute max-w-md">
              All numbers are verified as of our most recent independent audit. Our full methodology lives in the
              Transparency hub.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 md:gap-10">
            {headlineStats.map((s) => (
              <StatCounter key={s.label} stat={s} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 5 — Focus Areas Grid */}
      <Section tone="ivory">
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
      <Section tone="warm">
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

      {/* Section 7 — Stories of Change */}
      <Section tone="ivory">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">Stories of change</div>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
                The work, in the voice of the people doing it.
              </h2>
            </div>
            {STORY_AND_UPDATE_LINKS_ENABLED && (
              <Link href="/media" className="link-underline">
                All stories <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            )}
          </div>
          {/* Mobile: swipeable horizontal row. md+: grid. */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 no-scrollbar -mx-5 px-5 pb-2 sm:-mx-6 sm:px-6 sm:scroll-px-6 [&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[46%] md:mx-0 md:px-0 md:pb-0 md:grid md:gap-10 md:overflow-visible md:[&>*]:w-auto md:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 3).map((s) => (
              <StoryCard key={s.slug} story={s} linked={STORY_AND_UPDATE_LINKS_ENABLED} />
            ))}
          </div>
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

      {/* Section 11 — Latest from Sarvaam */}
      <Section tone="ivory">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">Latest from Sarvaam</div>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">Recent updates</h2>
            </div>
            {STORY_AND_UPDATE_LINKS_ENABLED && (
              <Link href="/media" className="link-underline">
                View all updates <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            )}
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <UpdateCard
              icon={Megaphone}
              kind="Press release"
              title={press[0].title}
              date={press[0].date}
              href={`/media#${press[0].slug}`}
            />
            <UpdateCard
              icon={Calendar}
              kind="Blog"
              title={blog[0].title}
              date={blog[0].date}
              href={`/blog`}
            />
            <UpdateCard
              icon={FileText}
              kind="Report"
              title="Annual Report 2024–25"
              date="2025-05-18"
              href="/transparency"
            />
          </div>
        </Container>
      </Section>

      {/* Section 12 — Get Involved CTA Band */}
      <Section tone="brand">
        <Container>
          <div className="eyebrow mb-3 text-white/85">Get involved</div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-3xl">
            {{ 1: "Be part of this work.", 2: "Two ways to be part of this work.", 3: "Three ways to be part of this work." }[involvedCards.length]}
          </h2>
          <div className={cn("mt-12 grid gap-6", { 1: "md:grid-cols-1 max-w-xl", 2: "md:grid-cols-2", 3: "md:grid-cols-3" }[involvedCards.length])}>
            {involvedCards.map((c) => (
              <InvolvedCard key={c.title} {...c} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 13 — Newsletter */}
      <Section tone="warm" size="tight" id="newsletter">
        <Container className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="eyebrow mb-3">Stay in the loop</div>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight">
              One email a month. Field notes, stories, reports.
            </h2>
          </div>
          <NewsletterInline />
        </Container>
      </Section>
    </>
  );
}

function UpdateCard({
  icon: Icon,
  kind,
  title,
  date,
  href,
}: {
  icon: typeof Megaphone;
  kind: string;
  title: string;
  date: string;
  href: string;
}) {
  const formatted = new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const meta = (
    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-mute">
      <Icon className="h-4 w-4 text-brand" aria-hidden />
      {kind} · {formatted}
    </div>
  );
  if (!STORY_AND_UPDATE_LINKS_ENABLED) {
    return (
      <div className="border border-line rounded-2xl p-6 bg-white">
        {meta}
        <h3 className="mt-4 font-display text-xl leading-snug">{title}</h3>
      </div>
    );
  }
  return (
    <Link href={href} className="group border border-line rounded-2xl p-6 bg-white hover:border-brand transition">
      {meta}
      <h3 className="mt-4 font-display text-xl group-hover:text-brand transition-colors leading-snug">{title}</h3>
      <span className="mt-6 inline-block text-brand text-sm font-medium">Read more →</span>
    </Link>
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

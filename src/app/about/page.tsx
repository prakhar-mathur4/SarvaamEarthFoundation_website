// About us — mission, founder's note, VMV, leadership, board, awards, reports.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import QuoteBlock from "@/components/QuoteBlock";
import ReportCard from "@/components/ReportCard";
import { leadership, board } from "@/content/leadership";
import { awards } from "@/content/awards";
import { reports } from "@/content/reports";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Our story, leadership and governance. Sarvaam Earth Foundation is an Indian non-profit that works with communities, panchayats and state governments.",
};

export default function AboutPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1776507178418-b9b689a1ad73?q=80&w=2000&auto=format&fit=crop"
        eyebrow="About Us"
        title="A foundation built on proximity to the problem."
        subtitle="We were founded in 2020 on a simple idea — the best development work is done with communities, not for them. Five years on, that is still our only working theory."
      />

      {/* Founder's note */}
      <Section tone="ivory">
        <Container className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden max-w-sm mx-auto md:max-w-none md:mx-0">
              <Image
                src="https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?q=80&w=1000&auto=format&fit=crop"
                alt="Founder portrait placeholder"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
              {/* TODO: replace with actual founder photograph */}
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="eyebrow mb-4">A note from the founder</div>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight leading-tight">
              I started Sarvaam because the best ideas I had ever heard about development came from the people living it.
            </h2>
            <p className="mt-6 text-lg text-mute leading-relaxed">
              Five years in, that intuition has only hardened. The work that endures is work that trusts communities to
              lead — and treats institutions, panchayats and public systems as our most important collaborators.
            </p>
            <p className="mt-6 text-ink font-display text-xl">— Arundhati Narayan</p>
            <p className="text-sm text-mute">Founder & Chairperson</p>
          </div>
        </Container>
      </Section>

      {/* VMV */}
      <Section tone="warm">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Vision",
                body:
                  "An India where every community has the institutions, skills and opportunities to shape its own future.",
              },
              {
                title: "Mission",
                body:
                  "To work alongside underserved communities across India to co-build solutions in education, health, livelihoods, women empowerment and environment — through strong local institutions.",
              },
              {
                title: "Values",
                body:
                  "Community first. Proximity to the problem. Public systems as partners. Transparency by default. Long-term over clever.",
              },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-8 border border-line">
                <div className="h-10 w-10 rounded-full bg-brand text-white flex items-center justify-center font-display text-sm">
                  {v.title[0]}
                </div>
                <h3 className="mt-6 font-display text-2xl">{v.title}</h3>
                <p className="mt-3 text-mute leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Leadership */}
      <Section tone="ivory" id="leadership">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Leadership</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">The team leading the work.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((p) => (
              <article key={p.name} className="group">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* TODO: replace with actual Sarvaam leadership portraits */}
                </div>
                <div className="mt-5 flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-xl">{p.name}</h3>
                    <p className="text-sm text-brand mt-0.5">{p.role}</p>
                  </div>
                  <Linkedin className="h-4 w-4 text-mute mt-1" aria-hidden />
                </div>
                <p className="mt-2 text-sm text-mute leading-relaxed">{p.bio}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <QuoteSection />

      {/* Board */}
      <Section tone="warm" id="board">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Board of Trustees</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">Governance you can audit.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {board.map((p) => (
              <article key={p.name} className="bg-white rounded-2xl border border-line p-6">
                <div className="relative h-24 w-24 rounded-full overflow-hidden">
                  <Image src={p.image} alt={p.name} fill sizes="96px" className="object-cover" />
                  {/* TODO: replace with actual board portraits */}
                </div>
                <h3 className="mt-4 font-display text-lg">{p.name}</h3>
                <p className="text-sm text-brand">{p.role}</p>
                <p className="mt-2 text-sm text-mute leading-relaxed">{p.bio}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Awards */}
      <Section tone="ivory" id="awards">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Awards & recognition</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">Signals we're on the right track.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((a) => (
              <div key={a.title} className="rounded-2xl border border-line p-6 bg-white">
                <div className="font-display text-5xl text-brand">{a.year}</div>
                <h3 className="mt-4 font-display text-lg leading-snug">{a.title}</h3>
                <p className="text-sm text-mute mt-1">{a.issuer}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Reports */}
      <Section tone="warm">
        <Container>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="eyebrow mb-3">Reports & financials</div>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
                Everything is on the record.
              </h2>
            </div>
            <Link href="/transparency" className="link-underline">
              Full transparency hub →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {reports.slice(0, 6).map((r) => (
              <ReportCard key={r.title} report={r} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

function QuoteSection() {
  return (
    <Section tone="ink">
      <Container>
        <QuoteBlock
          quote="Development is done at walking pace, in local languages, with people you've broken bread with."
          author="Arundhati Narayan"
          role="Founder & Chairperson, Sarvaam Earth Foundation"
        />
      </Container>
    </Section>
  );
}

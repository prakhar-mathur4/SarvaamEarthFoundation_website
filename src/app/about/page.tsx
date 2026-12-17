// About us — founder, then about the Foundation.

import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Our story, founder and values. Sarvaam Earth Foundation is an Indian non-profit that works with communities, panchayats and state governments.",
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

      {/* Founder */}
      <Section tone="ivory" id="founder">
        <Container className="grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-2">
            <div className="relative aspect-square rounded-2xl overflow-hidden max-w-sm mx-auto md:max-w-none md:mx-0">
              <Image
                src="/anuuj-mathhur.jpg"
                alt="Anuuj Mathhur, Founder of Sarvaam Earth Foundation"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="eyebrow mb-4">Founder</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-tight">Anuuj Mathhur</h2>
            <p className="mt-2 text-brand font-medium">Founder – Sarvaam Earth Foundation</p>
            <p className="mt-6 font-display text-2xl md:text-3xl leading-snug">People First, Planet Always</p>
            <div className="mt-6 space-y-5 text-lg text-mute leading-relaxed">
              <p>
                Anuuj Mathhur is a public policy, strategic communications and business advisory professional with
                over two decades of multidisciplinary experience across government relations, policy advocacy,
                institutional partnerships and business development.
              </p>
              <p>
                Driven by his commitment to social equity and environmental sustainability, he founded Sarvaam Earth
                Foundation with the vision of creating meaningful and lasting impact for people and the planet.
              </p>
              <p>
                His professional journey encompasses inclusive education, assistive technologies, emerging
                technologies, energy, ESG and sustainability. He has actively facilitated collaborations between
                government, industry, academia and civil society to address developmental challenges.
              </p>
              <p>
                He is also the Founder of the Centre for Sustainability Governance Advisory LLP (CSGA LLP) and a
                member of the National Association of Impact Leaders (NAIL). His academic and professional
                credentials include programmes from ISB Hyderabad, IIM Kozhikode, the University of London and the
                Indian Institute of Corporate Affairs (IICA).
              </p>
              <p>
                Through Sarvaam Earth Foundation, he envisions fostering inclusive development, environmental
                stewardship, community empowerment and sustainable livelihoods through collective action and
                meaningful partnerships.
              </p>
              <p>
                Guided by the Foundation’s philosophy of <em>“People First, Planet Always,”</em> he believes that
                human well-being and environmental responsibility are inseparable, and that true progress must
                empower communities while safeguarding the planet for generations to come.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* About the Foundation */}
      <Section tone="warm" id="foundation">
        <Container className="max-w-4xl">
          <div className="eyebrow mb-4">About the Foundation</div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-tight">Sarvaam Earth Foundation</h2>
          <p className="mt-4 font-display text-2xl md:text-3xl leading-snug text-brand">People First, Planet Always</p>
          <div className="mt-8 space-y-5 text-lg text-ink/80 leading-relaxed">
            <p>
              Sarvaam Earth Foundation is a not-for-profit initiative founded on the belief that human well-being and
              environmental sustainability are inseparable.
            </p>
            <p>
              Inspired by the Sanskrit word <em>Sarvam</em>, meaning “all” or “everything,” the Foundation embraces a
              holistic and inclusive approach to development, recognising the interconnectedness of people,
              communities and the planet.
            </p>
            <p>
              Our focus encompasses environmental conservation, climate action, inclusive education, skill
              development, community empowerment and sustainable livelihoods.
            </p>
            <p>
              Through meaningful partnerships, grassroots initiatives, awareness programmes and capacity building, we
              aspire to address social and environmental challenges and create measurable, sustainable and lasting
              impact.
            </p>
            <p>
              Guided by our philosophy of <em>“People First, Planet Always,”</em> we believe that true progress lies
              in empowering communities while protecting and preserving our planet.
            </p>
            <p>
              Together, we strive to build a more inclusive, equitable and sustainable world for present and future
              generations.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}

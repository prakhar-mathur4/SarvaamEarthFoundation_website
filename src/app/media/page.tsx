// Media & News — press releases + press kit.

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import { press } from "@/content/press";
import { Download, ExternalLink, Image as ImageIcon, Mic, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Media & News",
  description: "Press releases, media coverage and the Sarvaam Earth Foundation press kit.",
};

const kit = [
  { icon: ImageIcon, label: "Logo pack (SVG, PNG)", size: "1.2 MB" },
  { icon: ImageIcon, label: "Leadership headshots", size: "8.4 MB" },
  { icon: FileText, label: "Boilerplate copy (EN, HI)", size: "0.1 MB" },
  { icon: Mic, label: "Media contact one-pager", size: "0.2 MB" },
];

export default function MediaPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Media & news"
        title="In the news."
        subtitle="Press releases, mainstream coverage and the Sarvaam press kit. Media enquiries: press@sarvaamearthfoundation.org"
      />

      <Section tone="ivory">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Press releases & coverage</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">Latest.</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {press.map((p) => (
              <article key={p.slug} id={p.slug} className="grid md:grid-cols-5 gap-6 py-8 items-start">
                <div className="md:col-span-1 text-sm text-mute">
                  {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  <div className="mt-1 text-xs uppercase tracking-widest text-brand">{p.outlet}</div>
                </div>
                <div className="md:col-span-3">
                  <h3 className="font-display text-xl md:text-2xl leading-snug">{p.title}</h3>
                  <p className="mt-2 text-mute">{p.excerpt}</p>
                </div>
                <div className="md:col-span-1 md:text-right">
                  <a href="#" className="link-underline">
                    Read <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <div className="mb-10">
            <div className="eyebrow mb-3">Press kit</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
              Everything a journalist needs in one pack.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {kit.map((k) => (
              <a
                key={k.label}
                href="#"
                className="group flex items-center gap-4 bg-white border border-line rounded-xl p-4 hover:border-brand"
              >
                <div className="h-12 w-12 rounded-lg bg-warm text-brand flex items-center justify-center shrink-0">
                  <k.icon className="h-5 w-5" aria-hidden />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{k.label}</div>
                  <div className="text-xs text-mute mt-0.5">ZIP · {k.size}</div>
                </div>
                <Download className="h-5 w-5 text-mute group-hover:text-brand" aria-hidden />
              </a>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

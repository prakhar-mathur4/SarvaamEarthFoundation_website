// Blog listing shell.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import { blog } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Field notes, reflections and thinking from the team at Sarvaam Earth Foundation.",
};

export default function BlogPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1569249109757-93dd819b0e3b?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Blog"
        title="Field notes from the team."
        subtitle="Essays, reflections and ideas from the people doing the work."
      />
      <Section tone="ivory">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blog.map((p) => (
              <Link key={p.slug} href="#" className="group block">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* TODO: replace with actual Sarvaam photography */}
                </div>
                <div className="mt-5 text-xs text-mute flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-warm border border-line rounded-full text-ink/80">{p.category}</span>
                  <span>
                    {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <span>·</span>
                  <span>{p.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug group-hover:text-brand transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-mute">{p.excerpt}</p>
                <p className="mt-4 text-xs text-mute">By {p.author}</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

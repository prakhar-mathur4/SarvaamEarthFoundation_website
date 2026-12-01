// Full-width band with title, subtitle and a single CTA.

import Link from "next/link";
import Container from "./Container";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta: { label: string; href: string };
  tone?: "brand" | "ink" | "warm";
};

export default function CTABand({ eyebrow, title, subtitle, cta, tone = "brand" }: Props) {
  const bg = {
    brand: "bg-brand text-white",
    ink: "bg-ink text-ivory",
    warm: "bg-warm text-ink",
  }[tone];
  const btn = tone === "warm" ? "btn-primary" : "btn-white";
  return (
    <section className={cn("py-16 md:py-24", bg)}>
      <Container className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="max-w-2xl">
          {eyebrow && <div className="eyebrow mb-4 opacity-80">{eyebrow}</div>}
          <h2 className="font-display text-4xl md:text-5xl leading-tight tracking-tight">{title}</h2>
          {subtitle && <p className="mt-4 text-base md:text-lg opacity-90">{subtitle}</p>}
        </div>
        <Link href={cta.href} className={btn}>
          {cta.label}
        </Link>
      </Container>
    </section>
  );
}

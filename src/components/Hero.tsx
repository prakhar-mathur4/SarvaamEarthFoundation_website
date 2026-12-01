// Reusable hero component with image background, overlay and CTAs.

import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { cn } from "@/lib/cn";

type CTA = { label: string; href: string };

type Props = {
  image: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  primary?: CTA;
  secondary?: CTA;
  tall?: boolean;
  align?: "left" | "center";
};

export default function Hero({ image, eyebrow, title, subtitle, primary, secondary, tall, align = "left" }: Props) {
  return (
    <section className={cn("relative overflow-hidden text-white", tall ? "min-h-[72vh] md:min-h-[86vh]" : "min-h-[52vh] md:min-h-[62vh]")}>
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* TODO: replace with actual Sarvaam photography */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80" />
      <Container className={cn("relative z-10 flex flex-col justify-end min-h-[inherit] py-16 md:py-32", align === "center" && "items-center text-center")}>
        {eyebrow && <div className={cn("eyebrow text-ivory/80 mb-6", align === "center" && "mx-auto")}>{eyebrow}</div>}
        <h1 className={cn("font-display font-medium text-hero max-w-5xl", align === "center" && "mx-auto")}>
          {title}
        </h1>
        {subtitle && (
          <p className={cn("mt-6 text-lg md:text-xl max-w-2xl text-ivory/90", align === "center" && "mx-auto")}>
            {subtitle}
          </p>
        )}
        {(primary || secondary) && (
          <div className={cn("mt-10 flex flex-wrap gap-3", align === "center" && "justify-center")}>
            {primary && (
              <Link href={primary.href} className="btn-primary">
                {primary.label}
              </Link>
            )}
            {secondary && (
              <Link
                href={secondary.href}
                className="btn border border-white/40 text-white hover:bg-white hover:text-ink"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

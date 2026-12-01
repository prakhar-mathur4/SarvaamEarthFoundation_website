// Section wrapper with consistent vertical padding and optional background.

import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  tone?: "ivory" | "warm" | "ink" | "brand" | "white";
  id?: string;
  size?: "default" | "tight";
};

export default function Section({ children, className, tone = "ivory", id, size = "default" }: Props) {
  const bg = {
    ivory: "bg-ivory text-ink",
    warm: "bg-warm text-ink",
    ink: "bg-ink text-ivory",
    brand: "bg-brand text-white",
    white: "bg-white text-ink",
  }[tone];
  const pad = size === "tight" ? "py-10 sm:py-14 md:py-20" : "py-14 sm:py-20 md:py-28";
  return (
    <section id={id} className={cn(bg, pad, className)}>
      {children}
    </section>
  );
}

// IntersectionObserver-driven counter that animates to a target value on scroll.

"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/content/stats";

export default function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCurrent(stat.value);
      setStarted(true);
      return;
    }

    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
            const duration = 1600;
            const startedAt = performance.now();
            const frame = (now: number) => {
              const t = Math.min(1, (now - startedAt) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              setCurrent(stat.value * eased);
              if (t < 1) requestAnimationFrame(frame);
            };
            requestAnimationFrame(frame);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stat.value, started]);

  const formatted = (() => {
    const v = stat.decimals ? current.toFixed(stat.decimals) : Math.round(current);
    return `${stat.prefix ?? ""}${v}${stat.suffix ?? ""}`;
  })();

  return (
    <div ref={ref} className="border-t border-line pt-6 md:pt-8">
      <div className="font-display text-5xl md:text-6xl text-ink tracking-tight">{formatted}</div>
      <div className="mt-2 text-xs sm:text-sm text-mute uppercase tracking-widest break-words">{stat.label}</div>
    </div>
  );
}

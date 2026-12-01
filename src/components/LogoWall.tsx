// Partner logo wall — horizontal marquee with duplicated set for seamless loop.

import { partners } from "@/content/partners";

export default function LogoWall() {
  const row = [...partners, ...partners];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ivory to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ivory to-transparent z-10" />
      <div className="flex gap-10 animate-marquee w-max">
        {row.map((p, i) => (
          <div
            key={`${p}-${i}`}
            className="h-16 shrink-0 px-6 flex items-center justify-center border border-line rounded-xl bg-white min-w-[200px]"
          >
            <span className="font-display text-lg text-ink/70 whitespace-nowrap">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

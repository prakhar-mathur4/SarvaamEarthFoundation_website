// Image-led card used on the focus-areas grid.

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FocusArea } from "@/content/focusAreas";

export default function ProgramCard({ area }: { area: FocusArea }) {
  return (
    <Link
      href={`/what-we-do/${area.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-line bg-white flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={area.image}
          alt={area.title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* TODO: replace with actual Sarvaam photography */}
      </div>
      <div className="p-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl">{area.title}</h3>
          <ArrowUpRight className="h-5 w-5 text-brand opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
        </div>
        <p className="text-sm text-mute leading-relaxed">{area.blurb}</p>
        <span className="mt-2 text-brand text-sm font-medium">Know more →</span>
      </div>
    </Link>
  );
}

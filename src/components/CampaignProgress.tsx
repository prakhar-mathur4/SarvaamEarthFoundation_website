// Campaign progress bar block — raised amount vs goal + CTA.

import Link from "next/link";
import Image from "next/image";

type Props = {
  title: string;
  excerpt: string;
  image: string;
  raised: number;
  goal: number;
  donors: number;
  href: string;
};

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function CampaignProgress({ title, excerpt, image, raised, goal, donors, href }: Props) {
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <div className="grid lg:grid-cols-2 border border-line rounded-3xl overflow-hidden bg-white">
      <div className="relative aspect-[16/11] lg:aspect-auto">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        {/* TODO: replace with actual Sarvaam photography */}
      </div>
      <div className="p-8 md:p-12 flex flex-col justify-center">
        <div className="eyebrow mb-3 text-brand">Featured campaign</div>
        <h3 className="font-display text-3xl md:text-4xl leading-tight">{title}</h3>
        <p className="mt-4 text-mute">{excerpt}</p>

        <div className="mt-8">
          <div className="flex items-end justify-between text-sm">
            <div>
              <div className="text-xs uppercase tracking-widest text-mute">Raised</div>
              <div className="font-display text-2xl text-ink">{inr.format(raised)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-widest text-mute">Goal</div>
              <div className="font-display text-2xl text-ink">{inr.format(goal)}</div>
            </div>
          </div>
          <div className="mt-3 h-2.5 rounded-full bg-warm overflow-hidden">
            <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-mute">
            <span>{pct}% funded</span>
            <span>{donors.toLocaleString("en-IN")} donors</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={href} className="btn-primary">
            Donate to this cause
          </Link>
          <Link href="/what-we-do/education" className="btn-ghost">
            Learn more
          </Link>
        </div>
      </div>
    </div>
  );
}

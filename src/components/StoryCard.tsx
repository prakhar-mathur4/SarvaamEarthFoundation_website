// Editorial story card: image, tag, title, excerpt, read link.

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Story } from "@/content/stories";

type Props = {
  story: Story;
  /** When false the card is plain content with no link to the story. */
  linked?: boolean;
};

export default function StoryCard({ story, linked = true }: Props) {
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className={
            linked ? "object-cover transition-transform duration-700 group-hover:scale-105" : "object-cover"
          }
        />
        {/* TODO: replace with actual Sarvaam photography */}
        {story.isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              <Play className="h-6 w-6 text-brand" aria-hidden />
            </div>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-center gap-3 text-xs">
        <span className="px-2.5 py-1 rounded-full bg-warm text-ink/80 border border-line">{story.tag}</span>
        <span className="text-mute">{story.state}</span>
      </div>
      <h3
        className={
          linked
            ? "mt-3 font-display text-xl md:text-2xl leading-snug group-hover:text-brand transition-colors"
            : "mt-3 font-display text-xl md:text-2xl leading-snug"
        }
      >
        {story.title}
      </h3>
      <p className="mt-2 text-sm text-mute leading-relaxed">{story.excerpt}</p>
      {linked && <span className="mt-4 inline-block text-brand text-sm font-medium">Read story →</span>}
    </>
  );

  if (!linked) return <div className="block">{body}</div>;

  return (
    <Link href={`/media#${story.slug}`} className="group block">
      {body}
    </Link>
  );
}

// Editorial pull-quote block with attribution.

import { Quote } from "lucide-react";

type Props = {
  quote: string;
  author: string;
  role?: string;
};

export default function QuoteBlock({ quote, author, role }: Props) {
  return (
    <figure className="max-w-4xl mx-auto text-center">
      <Quote className="mx-auto h-8 w-8 text-brand" aria-hidden />
      <blockquote className="mt-6 font-display text-2xl md:text-4xl leading-tight tracking-tight">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6 text-sm text-mute">
        <span className="font-medium text-ink">{author}</span>
        {role && <span> · {role}</span>}
      </figcaption>
    </figure>
  );
}

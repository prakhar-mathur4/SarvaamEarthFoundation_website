// FAQ accordion with controlled-expansion and keyboard-friendly disclosure.

"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export type FAQ = { question: string; answer: string };

export default function FAQAccordion({ items }: { items: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question}>
            <button
              type="button"
              className="w-full text-left py-5 flex items-center gap-4"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="flex-1 font-display text-lg md:text-xl">{f.question}</span>
              {isOpen ? <Minus className="h-5 w-5 text-brand" /> : <Plus className="h-5 w-5 text-brand" />}
            </button>
            {isOpen && <div className="pb-6 pr-10 text-mute leading-relaxed">{f.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}

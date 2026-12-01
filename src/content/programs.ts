// Named programmes that sit under each focus area. The canonical definitions live inside
// `focusAreas.ts` under the `initiatives` key of each area — this file re-exposes them as a
// flat list of programmes for anywhere we want to list them cross-cutting.

import { focusAreas } from "./focusAreas";

export type Program = {
  slug: string;
  name: string;
  focusAreaSlug: string;
  focusAreaTitle: string;
  description: string;
};

export const programs: Program[] = focusAreas.flatMap((area) =>
  area.initiatives.map((init) => ({
    slug: init.title.toLowerCase().replace(/\s+/g, "-"),
    name: init.title,
    focusAreaSlug: area.slug,
    focusAreaTitle: area.title,
    description: init.description,
  }))
);

// Stories of change — placeholder narratives from the field.

export type Story = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  tag: string;
  state: string;
  isVideo?: boolean;
};

export const stories: Story[] = [
  {
    slug: "the-library-under-the-banyan",
    title: "The library under the banyan tree",
    excerpt:
      "In a village in Nalanda, a group of mothers built a library in a space the panchayat said they couldn't have. Then they filled it with children.",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1600&auto=format&fit=crop",
    tag: "Education",
    state: "Bihar",
  },
  {
    slug: "sakhi-sangeeta-s-first-100-days",
    title: "Sakhi Sangeeta's first 100 days",
    excerpt:
      "A newly trained community health worker on what it took to convince her village that a pregnant mother should eat four meals a day.",
    image: "https://images.unsplash.com/photo-1631815587646-b85a1bb027e1?q=80&w=1600&auto=format&fit=crop",
    tag: "Healthcare",
    state: "Jharkhand",
    isVideo: true,
  },
  {
    slug: "how-a-weavers-cooperative-doubled-its-income",
    title: "How a weavers' cooperative doubled its income",
    excerpt:
      "Twenty-eight weavers in Pochampally rewrote their relationship with the market — and with each other.",
    image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=1600&auto=format&fit=crop",
    tag: "Livelihoods",
    state: "Telangana",
  },
  {
    slug: "the-pond-the-village-forgot",
    title: "The pond the village forgot",
    excerpt:
      "A traditional water body, lost to encroachment, now holds enough water for 240 families through the summer.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop",
    tag: "Environment",
    state: "Rajasthan",
  },
  {
    slug: "pradhan-rekha-devi",
    title: "Why Pradhan Rekha Devi ran for office",
    excerpt:
      "A first-time elected sarpanch on what changed when the village budget went up on a wall for everyone to read.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1600&auto=format&fit=crop",
    tag: "Women Empowerment",
    state: "Odisha",
    isVideo: true,
  },
  {
    slug: "a-kaushal-kendra-graduates-her-first-cohort",
    title: "A Kaushal Kendra graduates its first cohort",
    excerpt:
      "Ninety days, forty-two trainees, one hospitality employer. The story of Sarvaam's first northeast skilling centre.",
    image: "https://images.unsplash.com/photo-1573165706511-3ffde6b1ea89?q=80&w=1600&auto=format&fit=crop",
    tag: "Livelihoods",
    state: "Assam",
  },
];

// Blog shell posts.

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
};

export const blog: BlogPost[] = [
  {
    slug: "what-ten-years-of-shgs-taught-us",
    title: "What ten years of SHGs taught us about women's leadership",
    excerpt:
      "Collectivisation changes who gets to speak in a room. That, more than the credit, is what lasts.",
    author: "Dr. Mariam Khan",
    date: "2025-10-28",
    readTime: "8 min read",
    category: "Women Empowerment",
    image: "https://images.unsplash.com/photo-1641749572766-08a4c9dadebd?q=80&w=1600&auto=format&fit=crop",
  },
  {
    slug: "designing-with-the-system-not-around-it",
    title: "Designing with the system, not around it",
    excerpt:
      "Why Sarvaam's education model is deliberately boring — and why that's the point.",
    author: "Vikram Deshpande",
    date: "2025-10-04",
    readTime: "12 min read",
    category: "Education",
    image: "https://images.unsplash.com/photo-1692269725911-87697c558be1?q=80&w=1600&auto=format&fit=crop",
  },
  {
    slug: "the-case-for-watershed-first-planning",
    title: "The case for watershed-first planning",
    excerpt:
      "Water security isn't a project. It's an organising principle for everything we do in rural India.",
    author: "Anand Mishra",
    date: "2025-09-12",
    readTime: "7 min read",
    category: "Environment",
    image: "https://images.unsplash.com/photo-1633410195091-bd66114cef5f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    slug: "measuring-what-matters-in-skilling",
    title: "Measuring what matters in skilling",
    excerpt:
      "Placement rates are a floor, not a ceiling. Here's what we measure after month six.",
    author: "Priya Subramanian",
    date: "2025-08-19",
    readTime: "9 min read",
    category: "Livelihoods",
    image: "https://images.unsplash.com/photo-1640292343595-889db1c8262e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    slug: "first-1000-days-field-notes",
    title: "Field notes from the first 1,000 days",
    excerpt:
      "From our Jharkhand team: what has changed, and what still needs to, in maternal and child nutrition.",
    author: "Dr. Mariam Khan",
    date: "2025-07-02",
    readTime: "6 min read",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1723005315946-4ba11c55de39?q=80&w=1600&auto=format&fit=crop",
  },
  {
    slug: "a-manifesto-for-local-institutions",
    title: "A manifesto for local institutions",
    excerpt:
      "The panchayat, the cooperative, the self-help group — the invisible architecture of Indian development.",
    author: "Arundhati Narayan",
    date: "2025-06-10",
    readTime: "10 min read",
    category: "Grassroots",
    image: "https://images.unsplash.com/photo-1661860484441-f48246604d72?q=80&w=1600&auto=format&fit=crop",
  },
];

// Leadership team + board placeholders.

export type Person = {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
};

export const leadership: Person[] = [
  {
    name: "Arundhati Narayan",
    role: "Founder & Chairperson",
    bio: "Three decades across development policy, impact philanthropy and grassroots mobilisation.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Vikram Deshpande",
    role: "Chief Executive Officer",
    bio: "Former district collector and public systems reformer. Leads Sarvaam's operations across 12 states.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Dr. Mariam Khan",
    role: "Chief Programmes Officer",
    bio: "Public health specialist who has built community health systems across South Asia and East Africa.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Rohit Chawla",
    role: "Chief Financial Officer",
    bio: "20+ years in non-profit finance, FCRA compliance and impact fund management.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Priya Subramanian",
    role: "Director, Partnerships",
    bio: "Previously CSR head at a Fortune 100 company. Builds Sarvaam's long-term funder and ecosystem relationships.",
    image: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Anand Mishra",
    role: "Director, Programmes North & East",
    bio: "Fifteen years leading education and livelihoods work across Bihar, Jharkhand and the northeast.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
  },
];

export const board: Person[] = [
  {
    name: "Justice (Retd.) K. Ramachandran",
    role: "Chair, Board of Trustees",
    bio: "Former Judge of the Supreme Court of India. Chairs Sarvaam's governance and child protection committees.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Dr. Sheela Bhide",
    role: "Trustee",
    bio: "Public health and social policy academic. Faculty at the Indian Institute of Public Health.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Nikhil Agarwal",
    role: "Trustee",
    bio: "Founding partner of an impact investment fund. Advises Sarvaam on financial sustainability.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Sunita Narain",
    role: "Trustee",
    bio: "Environmental policy leader with a lifetime of work on water, air and climate justice.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format&fit=crop",
  },
];

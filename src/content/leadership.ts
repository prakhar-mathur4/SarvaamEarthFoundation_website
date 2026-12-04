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
    image: "https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Vikram Deshpande",
    role: "Chief Executive Officer",
    bio: "Former district collector and public systems reformer. Leads Sarvaam's operations across 12 states.",
    image: "https://images.unsplash.com/photo-1742981365880-698cfb84492d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Dr. Mariam Khan",
    role: "Chief Programmes Officer",
    bio: "Public health specialist who has built community health systems across South Asia and East Africa.",
    image: "https://images.unsplash.com/photo-1758518729466-827cd8293992?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Rohit Chawla",
    role: "Chief Financial Officer",
    bio: "20+ years in non-profit finance, FCRA compliance and impact fund management.",
    image: "https://images.unsplash.com/photo-1656221010175-bcfeadcb6017?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Priya Subramanian",
    role: "Director, Partnerships",
    bio: "Previously CSR head at a Fortune 100 company. Builds Sarvaam's long-term funder and ecosystem relationships.",
    image: "https://images.unsplash.com/photo-1770627016447-cb9d29ed0398?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Anand Mishra",
    role: "Director, Programmes North & East",
    bio: "Fifteen years leading education and livelihoods work across Bihar, Jharkhand and the northeast.",
    image: "https://images.unsplash.com/photo-1712425718137-491250cfde88?q=80&w=600&auto=format&fit=crop",
  },
];

export const board: Person[] = [
  {
    name: "Justice (Retd.) K. Ramachandran",
    role: "Chair, Board of Trustees",
    bio: "Former Judge of the Supreme Court of India. Chairs Sarvaam's governance and child protection committees.",
    image: "https://images.unsplash.com/photo-1608364528975-eefaf5e86056?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Dr. Sheela Bhide",
    role: "Trustee",
    bio: "Public health and social policy academic. Faculty at the Indian Institute of Public Health.",
    image: "https://images.unsplash.com/photo-1768221677463-191fc4e15690?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Nikhil Agarwal",
    role: "Trustee",
    bio: "Founding partner of an impact investment fund. Advises Sarvaam on financial sustainability.",
    image: "https://images.unsplash.com/photo-1623510848605-3cf32d03059e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Sunita Narain",
    role: "Trustee",
    bio: "Environmental policy leader with a lifetime of work on water, air and climate justice.",
    image: "https://images.unsplash.com/photo-1646032540224-4ab44f77e6f2?q=80&w=600&auto=format&fit=crop",
  },
];

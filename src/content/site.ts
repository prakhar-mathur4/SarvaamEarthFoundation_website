// Global site data: nav, footer, social, contact, legal numbers.

export const site = {
  name: "Sarvaam Earth Foundation",
  shortName: "Sarvaam",
  tagline: "Building a more equitable world, one community at a time.",
  description:
    "Sarvaam Earth Foundation is an Indian non-profit working with communities across 12 states on education, healthcare, livelihoods, women empowerment, environment and grassroots institutions.",
  url: "https://sarvaamearthfoundation.org",
  email: {
    general: "info@sarvaamearthfoundation.org",
    donations: "donate@sarvaamearthfoundation.org",
    media: "press@sarvaamearthfoundation.org",
    csr: "partner@sarvaamearthfoundation.org",
    grievance: "grievance@sarvaamearthfoundation.org",
  },
  phone: "+91 74109 59555",
  address: {
    line1: "Sarvaam Earth Foundation",
    line2: "E-698, Nakul Path, Lal Kothi Scheme, Gandhi Nagar",
    city: "Jaipur",
    state: "Rajasthan",
    pin: "302015",
    country: "India",
  },
  compliance: {
    cin: "U85300DL2019NPL000000",
    "80g": "AAETS1234F/2023-2024/80G",
    "12a": "AAETS1234F/2023-2024/12A",
    fcra: "231660000",
    csr: "CSR00012345",
  },
  social: [
    { name: "Instagram", href: "https://instagram.com/sarvaamearth" },
    { name: "LinkedIn", href: "https://linkedin.com/company/sarvaamearth" },
    { name: "YouTube", href: "https://youtube.com/@sarvaamearth" },
    { name: "X", href: "https://x.com/sarvaamearth" },
    { name: "Facebook", href: "https://facebook.com/sarvaamearth" },
  ],
};

// The donate page is hidden for now. While false, every link and call-to-action that leads
// to /donate is removed, and /donate itself redirects home (see next.config.js).
// To bring donations back: set this to true and delete the redirect in next.config.js.
export const DONATE_ENABLED = false;

// Same for the Volunteer & Fellowship page (/get-involved/volunteer).
export const VOLUNTEER_ENABLED = false;

export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Where We Work", href: "/where-we-work" },
  { label: "Get Involved", href: "/get-involved" },
  // Hidden from the header for now; uncomment to restore.
  // { label: "Media", href: "/media" },
  // { label: "Transparency", href: "/transparency" },
];

export const footerNav = {
  about: [
    { label: "Our Story", href: "/about" },
    { label: "Leadership", href: "/about#leadership" },
    { label: "Board of Trustees", href: "/about#board" },
    { label: "Awards", href: "/about#awards" },
    { label: "Careers", href: "/get-involved" },
  ],
  programs: [
    { label: "Education", href: "/what-we-do/education" },
    { label: "Healthcare", href: "/what-we-do/healthcare" },
    { label: "Livelihoods & Skilling", href: "/what-we-do/livelihoods" },
    { label: "Women Empowerment", href: "/what-we-do/women-empowerment" },
    { label: "Environment", href: "/what-we-do/environment" },
    { label: "Grassroots Institutions", href: "/what-we-do/grassroots" },
  ],
  involved: [
    ...(DONATE_ENABLED ? [{ label: "Donate", href: "/donate" }] : []),
    { label: "Corporate / CSR", href: "/get-involved/corporate" },
    ...(VOLUNTEER_ENABLED ? [{ label: "Volunteer", href: "/get-involved/volunteer" }] : []),
    { label: "Fellowship", href: "/get-involved" },
    { label: "Newsletter", href: "/#newsletter" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Grievance Redressal", href: "/grievance-redressal" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Child Protection", href: "/child-protection-policy" },
  ],
};

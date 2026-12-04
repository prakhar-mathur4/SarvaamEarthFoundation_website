// The six programmatic focus areas Sarvaam works across.

export type FocusArea = {
  slug: string;
  title: string;
  blurb: string;
  image: string;
  challenge: string;
  approach: string;
  description: string;
  impact: { label: string; value: string }[];
  initiatives: { title: string; description: string }[];
};

export const focusAreas: FocusArea[] = [
  {
    slug: "education",
    title: "Education",
    blurb: "Foundational literacy, learning recovery and teacher capacity in India's most underserved blocks.",
    image: "https://images.unsplash.com/photo-1692269725911-87697c558be1?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "Nearly 50% of Grade 5 children in rural India cannot read a Grade 2 text. Learning loss from the pandemic has pushed a generation further behind.",
    approach:
      "We work hand-in-hand with state governments and panchayats to strengthen the public school system — not replace it. Our model combines teacher training, foundational learning kits, community libraries and remedial support.",
    description:
      "Sarvaam's education portfolio reaches over 1,200 government schools across 8 states. We co-design interventions with the SCERT and local DIETs, so that whatever we start can eventually be run by the system itself.",
    impact: [
      { label: "Children reached", value: "4.8L+" },
      { label: "Government schools", value: "1,200" },
      { label: "Teachers trained", value: "9,400" },
      { label: "Community libraries", value: "320" },
    ],
    initiatives: [
      {
        title: "Shiksha Setu",
        description: "A foundational literacy and numeracy programme co-designed with state SCERTs across grades 1–3.",
      },
      {
        title: "Gyan Kendra",
        description: "Community libraries run by local women collectives, open after school hours.",
      },
      {
        title: "Shikshak Sahayak",
        description: "In-service teacher mentoring with weekly classroom observation cycles.",
      },
      {
        title: "Digital Classrooms",
        description: "Low-bandwidth tablet-based learning for upper-primary students in remote blocks.",
      },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    blurb: "Last-mile maternal, child and adolescent health through a cadre of trained community health workers.",
    image: "https://images.unsplash.com/photo-1659718282969-04b841e139db?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "India's rural health infrastructure is stretched thin. Mothers travel hours for antenatal check-ups and nearly one in three children under five is stunted.",
    approach:
      "We train and sustain a network of Sarvaam Sakhis — community health workers from the same villages they serve — linking families to the public health system, from anganwadis to district hospitals.",
    description:
      "Working with Ministry of Health counterparts, our community health workers deliver screenings, counselling and referrals. We are focussed on first-1000-days nutrition, adolescent anaemia and NCD screening.",
    impact: [
      { label: "Villages served", value: "840" },
      { label: "Sarvaam Sakhis", value: "1,650" },
      { label: "Mothers counselled", value: "2.1L" },
      { label: "Children screened", value: "6.4L" },
    ],
    initiatives: [
      {
        title: "First 1,000 Days",
        description: "Nutrition and antenatal counselling from conception through a child's second birthday.",
      },
      {
        title: "Kishori Clinics",
        description: "Fortnightly adolescent health clinics tackling anaemia, menstrual health and mental wellbeing.",
      },
      {
        title: "NCD Swasthya",
        description: "Village-level screening camps for hypertension, diabetes and oral cancers.",
      },
      {
        title: "Sakhi Academy",
        description: "A certified training academy for community health workers in partnership with state health departments.",
      },
    ],
  },
  {
    slug: "livelihoods",
    title: "Livelihoods & Skilling",
    blurb: "Dignified work and sustainable enterprise for young adults and rural artisans.",
    image: "https://images.unsplash.com/photo-1719154717733-d37860cdee24?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "Over 12 million young Indians enter the workforce each year. Fewer than one in four has formal skills training and many drift into informal, low-wage work.",
    approach:
      "Sarvaam's skilling model is market-first. We partner with employers upfront, build short residential courses matched to those hiring plans, and provide placement, on-the-job mentoring and alumni support.",
    description:
      "We run skilling centres in tier-2 and tier-3 districts, combining technical training in sectors such as retail, hospitality, healthcare and green jobs with life-skills, English and financial literacy.",
    impact: [
      { label: "Youth trained", value: "48,000" },
      { label: "Placement rate", value: "78%" },
      { label: "Artisans supported", value: "6,200" },
      { label: "Centres operational", value: "26" },
    ],
    initiatives: [
      {
        title: "Kaushal Kendra",
        description: "Residential 90-day skilling centres with guaranteed employer linkages.",
      },
      {
        title: "Hunar Haat",
        description: "Market access for rural artisans — design, packaging and e-commerce listings.",
      },
      {
        title: "Green Collar",
        description: "Training young people for solar, EV and waste-management jobs.",
      },
      {
        title: "Udyam Sakhi",
        description: "Enterprise support for women-led micro-businesses with seed capital and mentoring.",
      },
    ],
  },
  {
    slug: "women-empowerment",
    title: "Women Empowerment",
    blurb: "Collectivisation, leadership and economic power for women in rural India.",
    image: "https://images.unsplash.com/photo-1641749572766-08a4c9dadebd?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "Female labour force participation in rural India hovers at 25%. Women-led decision making in gram panchayats, cooperatives and households remains systematically under-represented.",
    approach:
      "We invest in building women's institutions — self-help groups, federations and producer companies — and then we invest in their leaders. Collectivisation is the lever; leadership is the long game.",
    description:
      "Our women empowerment programmes work across financial inclusion, gender-based violence, leadership of panchayat representatives and the professionalisation of women-led farmer producer organisations.",
    impact: [
      { label: "Women in SHGs", value: "92,000" },
      { label: "SHG federations", value: "180" },
      { label: "Women leaders trained", value: "4,200" },
      { label: "FPOs supported", value: "34" },
    ],
    initiatives: [
      {
        title: "Shakti Sangha",
        description: "SHG formation, financial inclusion and federation building across 180 blocks.",
      },
      {
        title: "Mahila Pradhan",
        description: "Leadership training for elected women panchayat representatives.",
      },
      {
        title: "Anna Didi",
        description: "Women-led farmer producer organisations building market linkages.",
      },
      {
        title: "Sakhi Suraksha",
        description: "Community-anchored response to gender-based violence and legal aid.",
      },
    ],
  },
  {
    slug: "environment",
    title: "Environment",
    blurb: "Water security, regenerative agriculture and climate resilience for frontline communities.",
    image: "https://images.unsplash.com/photo-1633410195091-bd66114cef5f?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "Half of India faces water stress. Smallholder farmers absorb climate shocks with almost no safety net, and ecosystem restoration is still treated as an afterthought.",
    approach:
      "Sarvaam's environment work is community-anchored. Watershed planning, natural farming adoption, forest stewardship and plastic-waste reduction are all led by village institutions, with technical backstopping from us.",
    description:
      "Our programmes range from rejuvenating traditional water bodies and promoting natural farming to establishing decentralised waste management systems and building climate-resilient livelihoods.",
    impact: [
      { label: "Villages climate-resilient", value: "320" },
      { label: "Hectares restored", value: "11,400" },
      { label: "Water bodies revived", value: "260" },
      { label: "Farmers in natural farming", value: "18,000" },
    ],
    initiatives: [
      {
        title: "Jal Jeevan",
        description: "Watershed rejuvenation and community-managed water budgeting.",
      },
      {
        title: "Prakriti Kheti",
        description: "Transition support for smallholder farmers moving to natural farming practices.",
      },
      {
        title: "Van Panchayat",
        description: "Community forest stewardship and non-timber forest produce livelihoods.",
      },
      {
        title: "Nirmal Gaon",
        description: "Decentralised plastic and solid-waste management in panchayats.",
      },
    ],
  },
  {
    slug: "grassroots",
    title: "Grassroots Institutions",
    blurb: "Strengthening the panchayats, cooperatives and local non-profits that shape everyday life.",
    image: "https://images.unsplash.com/photo-1661860484441-f48246604d72?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "The last-mile delivery of welfare, entitlements and services still depends on under-resourced panchayats, cooperatives and local non-profits. Their capacity is the bottleneck for scale.",
    approach:
      "We work alongside local institutions — from gram panchayats to district-level NGO partners — with training, data systems and planning support, so they can deliver on their own mandate.",
    description:
      "Our grassroots work includes capacity building for panchayati raj institutions, incubation of district-level non-profits, and strengthening of producer and consumer cooperatives.",
    impact: [
      { label: "Panchayats supported", value: "520" },
      { label: "NGO partners incubated", value: "28" },
      { label: "Cooperatives strengthened", value: "140" },
      { label: "Officials trained", value: "7,800" },
    ],
    initiatives: [
      {
        title: "Gram Sankalp",
        description: "Participatory planning support to gram panchayats across focus districts.",
      },
      {
        title: "NGO Setu",
        description: "A 24-month incubation programme for district-level non-profit leaders.",
      },
      {
        title: "Sahkar Shakti",
        description: "Governance and compliance support to producer and consumer cooperatives.",
      },
      {
        title: "Data for Dignity",
        description: "Building simple data systems for local institutions to track their own delivery.",
      },
    ],
  },
];

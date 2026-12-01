// Twelve Indian states Sarvaam notionally works in.
// `svgId` matches a path id in indiaPaths.ts (sourced from @svg-maps/india).
// `slug` is the URL segment for /where-we-work/<slug>.

export type StatePresence = {
  name: string;
  slug: string;
  svgId: string;
  districts: number;
  flagship: string;
  since: number;
  summary: string;
};

export const states: StatePresence[] = [
  {
    name: "Bihar",
    slug: "bihar",
    svgId: "br",
    districts: 6,
    flagship: "Shiksha Setu",
    since: 2020,
    summary:
      "Learning-recovery camps across six districts, with a focus on first-generation learners and adolescent girls.",
  },
  {
    name: "Jharkhand",
    slug: "jharkhand",
    svgId: "jh",
    districts: 4,
    flagship: "Sarvaam Sakhi",
    since: 2021,
    summary:
      "Women-led self-help federations in tribal blocks — enterprise finance, livelihoods and civic literacy.",
  },
  {
    name: "Odisha",
    slug: "odisha",
    svgId: "or",
    districts: 5,
    flagship: "Shakti Sangha",
    since: 2020,
    summary:
      "Coastal climate-resilience and women's collectives in five districts along the Bay of Bengal belt.",
  },
  {
    name: "West Bengal",
    slug: "west-bengal",
    svgId: "wb",
    districts: 3,
    flagship: "Kaushal Kendra",
    since: 2022,
    summary:
      "District skilling centres running placement-linked trades for school-leavers in Jalpaiguri and Sundarbans.",
  },
  {
    name: "Uttar Pradesh",
    slug: "uttar-pradesh",
    svgId: "up",
    districts: 7,
    flagship: "Shiksha Setu",
    since: 2021,
    summary:
      "Public-school learning labs in Purvanchal and Bundelkhand, serving ~42,000 children across seven districts.",
  },
  {
    name: "Madhya Pradesh",
    slug: "madhya-pradesh",
    svgId: "mp",
    districts: 5,
    flagship: "Prakriti Kheti",
    since: 2020,
    summary:
      "Regenerative-agriculture producer groups across central MP — soil, seed and market linkage support.",
  },
  {
    name: "Chhattisgarh",
    slug: "chhattisgarh",
    svgId: "ct",
    districts: 3,
    flagship: "Van Panchayat",
    since: 2022,
    summary:
      "Forest-rights facilitation and NTFP value chains with Gond and Baiga communities.",
  },
  {
    name: "Rajasthan",
    slug: "rajasthan",
    svgId: "rj",
    districts: 4,
    flagship: "Jal Jeevan",
    since: 2020,
    summary:
      "Water-security programmes across arid western Rajasthan — recharge structures, drinking-water quality and village-level governance.",
  },
  {
    name: "Maharashtra",
    slug: "maharashtra",
    svgId: "mh",
    districts: 4,
    flagship: "Hunar Haat",
    since: 2021,
    summary:
      "Urban-livelihood centres in Marathwada and Vidarbha for migrant and informal-sector workers.",
  },
  {
    name: "Karnataka",
    slug: "karnataka",
    svgId: "ka",
    districts: 3,
    flagship: "Green Collar",
    since: 2023,
    summary:
      "Green-jobs apprenticeships in solar, waste and water trades, in partnership with state-run ITIs.",
  },
  {
    name: "Assam",
    slug: "assam",
    svgId: "as",
    districts: 3,
    flagship: "Kaushal Kendra",
    since: 2023,
    summary:
      "Tea-belt skilling and primary-health outreach in upper Assam — Dibrugarh, Tinsukia and Jorhat.",
  },
  {
    name: "Telangana",
    slug: "telangana",
    svgId: "tg",
    districts: 3,
    flagship: "Mahila Pradhan",
    since: 2022,
    summary:
      "Women-led gram-panchayat strengthening programme, with civic-leadership training for elected representatives.",
  },
];

export const statesBySlug = Object.fromEntries(states.map((s) => [s.slug, s]));
export const statesBySvgId = Object.fromEntries(states.map((s) => [s.svgId, s]));

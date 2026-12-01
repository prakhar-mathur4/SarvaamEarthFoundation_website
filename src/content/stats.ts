// Headline impact numbers used on home, about and focus-area pages.

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
};

export const headlineStats: Stat[] = [
  { label: "Lives impacted", value: 10, suffix: "M+" },
  { label: "Villages served", value: 150, suffix: "+" },
  { label: "Indian states", value: 12 },
  { label: "Partner organisations", value: 20, suffix: "+" },
  { label: "Years on the ground", value: 5, suffix: "+" },
];

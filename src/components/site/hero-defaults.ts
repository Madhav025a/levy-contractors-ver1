export type HeroContent = {
  eyebrow: string;
  line1: string;
  line2: string;
  accent: string;
  description: string;
  trustPoints: [string, string, string];
};

// Bundled hero copy; used whenever the content editor has no published value.
export const HERO_DEFAULTS: HeroContent = {
  eyebrow: "Nashville, Tennessee — Est. 1979",
  line1: "Experienced Environmental",
  line2: "Contractors.",
  accent: "Built Around Safety.",
  description:
    "Levy Contractors provides commercial and industrial asbestos abatement, demolition, and site assessment services across Tennessee, Alabama, Kentucky, and Georgia.",
  trustPoints: ["Since 1979", "Commercial & Industrial", "Safety First"],
};

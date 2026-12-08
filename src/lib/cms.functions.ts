import { createServerFn } from "@tanstack/react-start";
import { HERO_DEFAULTS, type HeroContent } from "@/components/site/hero-defaults";

type HeroDoc = {
  heroEyebrow?: string; heroHeadline?: string; heroHeadlineLine2?: string; heroAccentLine?: string;
  heroDescription?: string; heroTrustPoints?: string[];
} | null;

const txt = (v: unknown, fallback: string) => (typeof v === "string" && v.trim() ? v.trim() : fallback);

// Homepage hero copy from the content editor; any missing field or a Sanity outage falls back
// to the bundled copy so the page never renders empty.
export const getHomeHero = createServerFn({ method: "GET" }).handler(async (): Promise<HeroContent> => {
  try {
    const { sanity } = await import("./cms.server");
    const d = await sanity.fetch<HeroDoc>(
      `*[_type == "homePage" && _id == "homePage"][0]{heroEyebrow, heroHeadline, heroHeadlineLine2, heroAccentLine, heroDescription, heroTrustPoints}`,
    );
    if (!d) return HERO_DEFAULTS;
    const tp = HERO_DEFAULTS.trustPoints.map((f, i) => txt(d.heroTrustPoints?.[i], f)) as HeroContent["trustPoints"];
    return {
      eyebrow: txt(d.heroEyebrow, HERO_DEFAULTS.eyebrow),
      line1: txt(d.heroHeadline, HERO_DEFAULTS.line1),
      line2: typeof d.heroHeadlineLine2 === "string" ? d.heroHeadlineLine2.trim() : HERO_DEFAULTS.line2,
      accent: typeof d.heroAccentLine === "string" ? d.heroAccentLine.trim() : HERO_DEFAULTS.accent,
      description: txt(d.heroDescription, HERO_DEFAULTS.description),
      trustPoints: tp,
    };
  } catch (err) {
    console.error("cms.hero.failed", err instanceof Error ? err.message : err);
    return HERO_DEFAULTS;
  }
});

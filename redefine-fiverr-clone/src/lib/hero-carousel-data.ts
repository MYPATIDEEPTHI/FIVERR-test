import type { HeroCarouselTalent } from "@/types";
export type { HeroCarouselTalent };

const AVATAR_CLIP = {
  x: "12.5%",
  y: "87.5%",
  xPct: 0.125,
  yPct: 0.875,
} as const;

export { AVATAR_CLIP };

/** Carousel slides are loaded dynamically from Firestore.
 *  No hardcoded talent data remains here.
 */
export function getHeroCarouselSlides(_categorySlug: string): HeroCarouselTalent[] {
  return [];
}

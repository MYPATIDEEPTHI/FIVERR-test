import type { TalentPortfolio, PortfolioProjectDetail } from "@/types";

/** Merge Firestore portfolio over local seed; DB wins per project slug. */
export function mergePortfolios(
  seed: TalentPortfolio,
  fromDb: TalentPortfolio | null
): TalentPortfolio {
  if (!fromDb) return seed;

  const bySlug = new Map<string, PortfolioProjectDetail>();
  for (const p of seed.projects) bySlug.set(p.slug, p);
  for (const p of fromDb.projects) bySlug.set(p.slug, p);

  return {
    talentSlug: fromDb.talentSlug || seed.talentSlug,
    talentName: fromDb.talentName || seed.talentName,
    talentTitle: fromDb.talentTitle || seed.talentTitle,
    talentImage: fromDb.talentImage || seed.talentImage,
    projects: Array.from(bySlug.values()),
  };
}

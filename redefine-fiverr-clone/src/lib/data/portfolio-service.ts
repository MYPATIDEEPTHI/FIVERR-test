import { isFirebaseConfigured } from "@/lib/firebase/config";
import { fetchPortfolioFromFirestore } from "@/lib/firebase/portfolios";
import {
  getTalentPortfolio,
  getPortfolioProject,
  portfolioBySlugForSeed,
  type TalentPortfolio,
  type PortfolioProjectDetail,
} from "@/lib/portfolio-data";
import { mergePortfolios } from "@/lib/data/portfolio-merge";
import type { PortfolioProjectTitleInput } from "@/types";

export type { TalentPortfolio, PortfolioProjectDetail };
export { getPortfolioProject };

export async function getTalentPortfolioData(
  talentSlug: string,
  talentName: string,
  talentTitle: string,
  talentImage: string,
  projectTitles: PortfolioProjectTitleInput[]
): Promise<TalentPortfolio | null> {
  const seeded = portfolioBySlugForSeed[talentSlug];
  const local = getTalentPortfolio(talentSlug, talentName, talentTitle, talentImage, projectTitles);

  if (isFirebaseConfigured()) {
    try {
      const fromDb = await fetchPortfolioFromFirestore(talentSlug);
      if (seeded) {
        const merged = mergePortfolios(seeded, fromDb);
        return {
          ...merged,
          projects: merged.projects.filter(
            (project) =>
              (project.moderationStatus ?? "approved") === "approved" && project.hidden !== true
          ),
        };
      }
      if (fromDb?.projects?.length) {
        const filteredFromDb = {
          ...fromDb,
          projects: fromDb.projects.filter(
            (project) =>
              (project.moderationStatus ?? "approved") === "approved" && project.hidden !== true
          ),
        };
        if (local && local.projects.length > filteredFromDb.projects.length) return local;
        return filteredFromDb;
      }
    } catch (error) {
      console.warn("[portfolio-service] Firestore fetch failed, using local data:", error);
    }
  }

  if (seeded) {
    return {
      ...seeded,
      projects: seeded.projects.filter(
        (project) =>
          (project.moderationStatus ?? "approved") === "approved" && project.hidden !== true
      ),
    };
  }
  return local
    ? {
        ...local,
        projects: local.projects.filter(
          (project) =>
            (project.moderationStatus ?? "approved") === "approved" && project.hidden !== true
        ),
      }
    : null;
}

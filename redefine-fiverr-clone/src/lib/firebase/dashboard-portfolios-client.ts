import type { PortfolioProjectDetail, TalentPortfolio } from "@/lib/portfolio-data";
import {
  deletePortfolioFromFirestore,
  fetchPortfolioFromFirestore,
  upsertPortfolioInFirestore,
} from "./portfolios";
import { listTalentsClient } from "./dashboard-talents-client";

export async function getPortfolioForAdminClient(
  talentSlug: string
): Promise<TalentPortfolio | null> {
  return fetchPortfolioFromFirestore(talentSlug);
}

export async function savePortfolioProjectClient(
  talentSlug: string,
  projectSlug: string,
  project: PortfolioProjectDetail
): Promise<TalentPortfolio> {
  const talent = (await listTalentsClient()).find((item) => item.slug === talentSlug);
  const current = await getPortfolioForAdminClient(talentSlug);
  const basePortfolio = current ?? {
    talentSlug,
    talentName: talent?.name ?? "",
    talentTitle: talent?.title ?? "",
    talentImage: talent?.image ?? "",
    projects: [],
  };

  const nextProject = { ...project, slug: projectSlug };
  const index = basePortfolio.projects.findIndex((item) => item.slug === projectSlug);
  const projects =
    index >= 0
      ? basePortfolio.projects.map((item, itemIndex) => (itemIndex === index ? nextProject : item))
      : [...basePortfolio.projects, nextProject];

  const portfolio: TalentPortfolio = {
    ...basePortfolio,
    talentSlug,
    talentName: talent?.name ?? basePortfolio.talentName,
    talentTitle: talent?.title ?? basePortfolio.talentTitle,
    talentImage: talent?.image ?? basePortfolio.talentImage,
    projects,
  };
  await upsertPortfolioInFirestore(portfolio);
  return portfolio;
}

export async function deletePortfolioProjectClient(
  talentSlug: string,
  projectSlug: string
): Promise<TalentPortfolio | null> {
  const current = await getPortfolioForAdminClient(talentSlug);
  if (!current) return null;

  const projects = current.projects.filter((project) => project.slug !== projectSlug);
  const portfolio: TalentPortfolio = { ...current, projects };
  await upsertPortfolioInFirestore(portfolio);
  return portfolio;
}

export async function deletePortfolioClient(talentSlug: string): Promise<void> {
  await deletePortfolioFromFirestore(talentSlug);
}

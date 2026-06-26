import { notFound } from "next/navigation";
import { getTalentPortfolioData, getPortfolioProject } from "@/lib/data/portfolio-service";
import { getTalentBySlug } from "@/lib/data/talents-service";
import type { ProjectDetailPageData } from "@/types";
export type { ProjectDetailPageData };

export async function loadProjectDetailPage(
  categorySlug: string,
  talentSlug: string,
  projectSlug: string
): Promise<ProjectDetailPageData> {
  const talent = await getTalentBySlug(talentSlug);
  if (!talent) notFound();

  const portfolio = await getTalentPortfolioData(
    talent.slug,
    talent.name,
    talent.title,
    talent.image,
    talent.projects.map((p) => ({ title: p.title, description: p.description }))
  );
  if (!portfolio) notFound();

  const project = getPortfolioProject(portfolio, projectSlug);
  if (!project) notFound();

  return { portfolio, project, categorySlug };
}

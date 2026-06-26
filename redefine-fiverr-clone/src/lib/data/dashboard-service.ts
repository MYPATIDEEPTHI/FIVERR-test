import { getTalentPortfolioData, getPortfolioProject } from "@/lib/data/portfolio-service";
import { getTalentsByCategory, type Talent } from "@/lib/data/talents-service";
import { FEATURED_DASHBOARD_PROJECT } from "@/lib/routes";
import type { PortfolioProjectDetail } from "@/lib/portfolio-data";
import type { DashboardFeaturedProject, DashboardSnapshot } from "@/types/dashboard";
export type { DashboardFeaturedProject, DashboardSnapshot } from "@/types/dashboard";

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  const { categorySlug, talentSlug, projectSlug } = FEATURED_DASHBOARD_PROJECT;
  const categoryHref = `/categories/${categorySlug}`;

  const talents = await getTalentsByCategory(categorySlug);

  const talent = talents.find((t) => t.slug === talentSlug) ?? null;
  let featuredProject: DashboardFeaturedProject | null = null;

  if (talent) {
    const portfolio = await getTalentPortfolioData(
      talent.slug,
      talent.name,
      talent.title,
      talent.image,
      talent.projects.map((p) => ({ title: p.title, description: p.description }))
    );
    const project = portfolio ? getPortfolioProject(portfolio, projectSlug) : undefined;

    if (portfolio && project) {
      featuredProject = {
        categorySlug,
        talentSlug,
        talentName: portfolio.talentName,
        talentTitle: portfolio.talentTitle,
        talentImage: portfolio.talentImage,
        project,
        href: `/categories/${categorySlug}/${talentSlug}/projects/${projectSlug}`,
      };
    }
  }

  return { talents, featuredProject, categoryHref };
}

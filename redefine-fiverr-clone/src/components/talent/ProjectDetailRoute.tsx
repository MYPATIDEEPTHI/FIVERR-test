"use client";

import React, { use } from "react";
import { notFound } from "next/navigation";
import ProjectDetailView from "@/components/talent/ProjectDetailView";
import { getPortfolioProject } from "@/lib/data/portfolio-service";
import { useTalent } from "@/lib/hooks/useTalent";
import { useTalentPortfolio } from "@/lib/hooks/useTalentPortfolio";
import type { ProjectDetailRouteProps } from "@/types";

const ProjectDetailRoute: React.FC<ProjectDetailRouteProps> = ({ categorySlug, params }) => {
  const { slug: talentSlug, projectSlug } = use(params);
  const { talent, loading: talentLoading, error: talentError } = useTalent(talentSlug);
  const { portfolio, loading: portfolioLoading } = useTalentPortfolio(talent);

  if (talentLoading || portfolioLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="paragraph-sm text-gray-500">Loading project…</p>
      </div>
    );
  }

  if (talentError || !talent) return notFound();
  if (!portfolio) return notFound();

  const project = getPortfolioProject(portfolio, projectSlug);
  if (!project) return notFound();

  return (
    <ProjectDetailView
      portfolio={portfolio}
      project={project}
      categorySlug={categorySlug}
      variant="page"
    />
  );
};

export default ProjectDetailRoute;

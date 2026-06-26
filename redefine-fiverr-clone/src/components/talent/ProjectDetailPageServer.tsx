import React from "react";
import ProjectDetailView from "@/components/talent/ProjectDetailView";
import { loadProjectDetailPage } from "@/lib/load-project-detail-page";
import { parseInitialCoverIndexFromSearch } from "@/lib/portfolio-cover-variants";
import type { ProjectDetailPageServerProps } from "@/types";

export default async function ProjectDetailPageServer({
  categorySlug,
  params,
  searchParams,
}: ProjectDetailPageServerProps) {
  const { slug, projectSlug } = await params;
  const { portfolio, project } = await loadProjectDetailPage(categorySlug, slug, projectSlug);

  const sp = searchParams != null ? await searchParams : {};
  const initialCoverIndex = parseInitialCoverIndexFromSearch(sp.cover, project);

  return (
    <ProjectDetailView
      portfolio={portfolio}
      project={project}
      categorySlug={categorySlug}
      variant="page"
      initialCoverIndex={initialCoverIndex}
    />
  );
}

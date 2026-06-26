import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default async function GenericProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ categorySlug: string; talentSlug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await params;
  // Note: ProjectDetailPageServer expects params to have a 'slug' for the talent.
  // We need to map 'talentSlug' to 'slug' because the underlying component relies on params.slug.
  const mappedParams = Promise.resolve({
    slug: resolvedParams.talentSlug,
    projectSlug: resolvedParams.projectSlug,
  });

  return (
    <ProjectDetailPageServer
      categorySlug={resolvedParams.categorySlug}
      params={mappedParams}
      searchParams={searchParams}
    />
  );
}

import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function GraphicsDesignProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="graphics-design"
      params={params}
      searchParams={searchParams}
    />
  );
}

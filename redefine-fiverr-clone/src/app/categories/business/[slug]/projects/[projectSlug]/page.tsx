import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function BusinessProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="business"
      params={params}
      searchParams={searchParams}
    />
  );
}

import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function AiServicesProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="ai-services"
      params={params}
      searchParams={searchParams}
    />
  );
}

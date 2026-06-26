import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function ConsultingProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="consulting"
      params={params}
      searchParams={searchParams}
    />
  );
}

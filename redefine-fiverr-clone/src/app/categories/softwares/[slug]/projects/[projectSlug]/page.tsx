import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function SoftwaresProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="softwares"
      params={params}
      searchParams={searchParams}
    />
  );
}

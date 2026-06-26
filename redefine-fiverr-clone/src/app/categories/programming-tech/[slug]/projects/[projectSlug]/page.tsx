import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function ProgrammingTechProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="programming-tech"
      params={params}
      searchParams={searchParams}
    />
  );
}

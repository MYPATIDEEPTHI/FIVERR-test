import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function DigitalMarketingProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="digital-marketing"
      params={params}
      searchParams={searchParams}
    />
  );
}

import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function WritingTranslationProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="writing-translation"
      params={params}
      searchParams={searchParams}
    />
  );
}

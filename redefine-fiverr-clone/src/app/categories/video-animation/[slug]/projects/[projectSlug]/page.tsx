import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function VideoAnimationProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="video-animation"
      params={params}
      searchParams={searchParams}
    />
  );
}

import ProjectDetailPageServer from "@/components/talent/ProjectDetailPageServer";

export default function MusicAudioProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ProjectDetailPageServer
      categorySlug="music-audio"
      params={params}
      searchParams={searchParams}
    />
  );
}

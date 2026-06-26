import AutomotiveProjectManager from "@/components/dashboard/AutomotiveProjectManager";

export default async function DashboardAutomotiveProjectEditPage({
  params,
}: {
  params: Promise<{ talentSlug: string; projectSlug: string }>;
}) {
  const { talentSlug, projectSlug } = await params;

  return (
    <AutomotiveProjectManager
      mode="edit"
      initialTalentSlug={talentSlug}
      initialProjectSlug={projectSlug}
    />
  );
}

import { getTalents, sortTalentsForList } from "@/lib/data/talents-service";
import { mergePortfolios } from "@/lib/data/portfolio-merge";
import { portfolioBySlugForSeed } from "@/lib/portfolio-data";
import type { TalentPortfolio, PortfolioProjectDetail } from "@/types";
import type { Talent } from "@/lib/talents-data";
import type { CreateTalentInput } from "@/types";
import {
  fetchPortfolioFromFirestore,
} from "@/lib/firebase/portfolios";
import { FEATURED_DASHBOARD_PROJECT } from "@/lib/routes";
import { slugify } from "@/lib/slugify";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { deleteFirestoreDocumentRest, setFirestoreDocumentRest } from "@/lib/firebase/firestore-rest";

export async function getTalentsForAdmin(): Promise<Talent[]> {
  return sortTalentsForList(await getTalents());
}

export async function getPortfolioForAdmin(talentSlug: string): Promise<TalentPortfolio | null> {
  const seed = portfolioBySlugForSeed[talentSlug] ?? null;
  const fromDb = await fetchPortfolioFromFirestore(talentSlug);
  if (seed) return mergePortfolios(seed, fromDb);
  return fromDb;
}

export async function saveTalent(talent: Talent, token: string): Promise<void> {
  await setFirestoreDocumentRest(
    FIRESTORE_COLLECTIONS.talents,
    talent.slug,
    { ...talent, updatedAt: new Date().toISOString() },
    token
  );
}

export async function createTalent(input: CreateTalentInput, token: string): Promise<Talent> {
  const existing = await getTalents();
  const maxId = existing.reduce((m, t) => Math.max(m, t.id), 0);
  const slug = slugify(input.name) || `talent-${maxId + 1}`;
  const fallbackImage = `https://picsum.photos/seed/${slug}/300/300`;

  const talent: Talent = {
    id: maxId + 1,
    slug,
    name: input.name,
    title: input.title,
    expertArea: input.expertArea ?? "Design",
    timezone: input.timezone ?? "Asia/Kolkata",
    location: input.location ?? "India",
    cityState: input.cityState ?? "India",
    company: input.company ?? "",
    memberSince:
      input.memberSince ??
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    description: input.description,
    fullBio: input.fullBio ?? input.description ?? input.name,
    skills: input.skills?.length ? input.skills : ["UX Design"],
    expertiseTags: input.expertiseTags ?? [],
    image: input.image || fallbackImage,
    available: input.available ?? true,
    moderationStatus: input.moderationStatus ?? "pending",
    hidden: input.hidden ?? false,
    categorySlugs: input.categorySlugs?.length ? input.categorySlugs : ["digital-marketing"],
    projects: [],
    workExperience: [],
  };

  await saveTalent(talent, token);
  return talent;
}

export async function deleteTalent(slug: string, token: string): Promise<void> {
  await Promise.all([
    deleteFirestoreDocumentRest(FIRESTORE_COLLECTIONS.talents, slug, token),
    deleteFirestoreDocumentRest(FIRESTORE_COLLECTIONS.portfolios, slug, token),
  ]);
}

export async function savePortfolioProject(
  talentSlug: string,
  projectSlug: string,
  project: PortfolioProjectDetail,
  token: string
): Promise<TalentPortfolio> {
  const talent = (await getTalents()).find((item) => item.slug === talentSlug);
  const current = await getPortfolioForAdmin(talentSlug);
  const basePortfolio = current ?? {
    talentSlug,
    talentName: talent?.name ?? "",
    talentTitle: talent?.title ?? "",
    talentImage: talent?.image ?? "",
    projects: [],
  };

  const idx = basePortfolio.projects.findIndex((p) => p.slug === projectSlug);
  const nextProject = { ...project, slug: projectSlug };
  const projects =
    idx >= 0
      ? basePortfolio.projects.map((p, i) => (i === idx ? nextProject : p))
      : [...basePortfolio.projects, nextProject];

  const portfolio: TalentPortfolio = {
    ...basePortfolio,
    talentSlug,
    talentName: talent?.name ?? basePortfolio.talentName,
    talentTitle: talent?.title ?? basePortfolio.talentTitle,
    talentImage: talent?.image ?? basePortfolio.talentImage,
    projects,
  };
  await setFirestoreDocumentRest(FIRESTORE_COLLECTIONS.portfolios, talentSlug, portfolio, token);
  return portfolio;
}

export async function deletePortfolioProject(
  talentSlug: string,
  projectSlug: string,
  token: string
): Promise<TalentPortfolio | null> {
  const current = await getPortfolioForAdmin(talentSlug);
  if (!current) return null;

  const projects = current.projects.filter((project) => project.slug !== projectSlug);
  if (projects.length === current.projects.length) {
    return current;
  }

  const portfolio: TalentPortfolio = { ...current, projects };
  await setFirestoreDocumentRest(FIRESTORE_COLLECTIONS.portfolios, talentSlug, portfolio, token);
  return portfolio;
}

export async function getFeaturedProjectForAdmin(): Promise<{
  portfolio: TalentPortfolio;
  project: PortfolioProjectDetail;
} | null> {
  const { talentSlug, projectSlug } = FEATURED_DASHBOARD_PROJECT;
  const portfolio = await getPortfolioForAdmin(talentSlug);
  if (!portfolio) return null;
  const project = portfolio.projects.find((p) => p.slug === projectSlug);
  if (!project) return null;
  return { portfolio, project };
}

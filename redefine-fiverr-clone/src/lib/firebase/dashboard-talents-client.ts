import { getTalents, sortTalentsForList } from "@/lib/data/talents-service";
import { deletePortfolioFromFirestore } from "./portfolios";
import {
  deleteTalentFromFirestore,
  fetchTalentsFromFirestore,
  upsertTalentInFirestore,
} from "./talents";
import type { Talent, CreateTalentClientInput } from "@/types";
export type { CreateTalentClientInput };
import { slugify } from "@/lib/slugify";

export async function listTalentsClient(): Promise<Talent[]> {
  const fromDb = await fetchTalentsFromFirestore();
  if (fromDb.length > 0) {
    return sortTalentsForList(fromDb);
  }

  return sortTalentsForList(await getTalents());
}

export async function createTalentClient(input: CreateTalentClientInput): Promise<Talent> {
  const existing = await listTalentsClient();
  const maxId = existing.reduce((max, talent) => Math.max(max, talent.id), 0);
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
    memberSince: input.memberSince ?? "",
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

  await upsertTalentInFirestore(talent);
  return talent;
}

export async function saveTalentClient(talent: Talent): Promise<Talent> {
  await upsertTalentInFirestore(talent);
  return talent;
}

export async function deleteTalentClient(slug: string): Promise<void> {
  await Promise.all([deleteTalentFromFirestore(slug), deletePortfolioFromFirestore(slug)]);
}

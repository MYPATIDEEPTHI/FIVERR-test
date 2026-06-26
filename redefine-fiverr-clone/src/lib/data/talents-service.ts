import { isFirebaseConfigured } from "@/lib/firebase/config";
import { fetchTalentBySlugFromFirestore, fetchTalentsFromFirestore } from "@/lib/firebase/talents";
import type { Talent } from "@/lib/talents-data";

export type { Talent };

export async function getTalents(): Promise<Talent[]> {
  if (!isFirebaseConfigured()) return [];
  try {
    return await fetchTalentsFromFirestore();
  } catch (error) {
    console.warn("[talents-service] Firestore fetch failed:", error);
    return [];
  }
}

export async function getTalentsByCategory(
  categorySlug: string,
  subCategorySlug?: string
): Promise<Talent[]> {
  const all = sortTalentsForList(await getTalents());
  return all.filter(
    (t) =>
      (!t.categorySlugs?.length || t.categorySlugs.includes(categorySlug)) &&
      (!subCategorySlug || !t.subCategorySlug || t.subCategorySlug === subCategorySlug) &&
      t.available !== false &&
      t.hidden !== true &&
      (t.moderationStatus ?? "approved") === "approved"
  );
}

export async function getTalentBySlug(slug: string): Promise<Talent | null> {
  if (!isFirebaseConfigured()) return null;
  try {
    const talent = await fetchTalentBySlugFromFirestore(slug);
    if (!talent) return null;
    if (talent.available === false || talent.hidden === true) return null;
    if ((talent.moderationStatus ?? "approved") !== "approved") return null;
    return talent;
  } catch (error) {
    console.warn("[talents-service] Firestore fetch failed:", error);
    return null;
  }
}

export function sortTalentsForList(list: Talent[]): Talent[] {
  return [...list].sort((a, b) => {
    if (typeof a.id === "number" && typeof b.id === "number") return a.id - b.id;
    return String(a.id).localeCompare(String(b.id));
  });
}

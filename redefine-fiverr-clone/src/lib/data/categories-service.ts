import { isFirebaseConfigured } from "@/lib/firebase/config";
import { fetchCategoriesFromFirestore, upsertCategoryInFirestore } from "@/lib/firebase/categories";
import type { Category } from "@/lib/categories-data";

export type { Category };

/** Categories for public/storefront use — real database data only. */
export async function getCategories(): Promise<Category[]> {
  if (!isFirebaseConfigured()) {
    console.warn("[categories-service] Firebase is not configured; no categories to display.");
    return [];
  }
  try {
    const fromDb = await fetchCategoriesFromFirestore();
    return fromDb.filter((c) => c.active);
  } catch (error) {
    console.warn("[categories-service] Firestore fetch failed:", error);
    return [];
  }
}

export async function getAllCategoriesForAdmin(): Promise<Category[]> {
  if (!isFirebaseConfigured()) return [];
  try {
    return await fetchCategoriesFromFirestore();
  } catch (error) {
    console.warn("[categories-service] admin fetch failed:", error);
    return [];
  }
}

export async function saveCategory(category: Category): Promise<void> {
  await upsertCategoryInFirestore(category);
}

export async function seedDefaultCategories(): Promise<number> {
  return 0;
}

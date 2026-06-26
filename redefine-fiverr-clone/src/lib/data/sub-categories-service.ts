import {
  fetchSubCategoriesFromFirestore,
  upsertSubCategoryInFirestore,
} from "@/lib/firebase/sub-categories";
import type { SubCategoryOption } from "@/types/category";

export type { SubCategoryOption };

export async function getSubCategories(
  categorySlug?: string
): Promise<SubCategoryOption[]> {
  try {
    return await fetchSubCategoriesFromFirestore(categorySlug);
  } catch (error) {
    console.warn("[sub-categories-service] fetch failed:", error);
    return [];
  }
}

export async function getAllSubCategoriesForAdmin(): Promise<SubCategoryOption[]> {
  return getSubCategories();
}

export async function saveSubCategory(
  subCategory: SubCategoryOption
): Promise<void> {
  await upsertSubCategoryInFirestore(subCategory);
}

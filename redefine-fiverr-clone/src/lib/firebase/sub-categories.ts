import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  where,
  type DocumentData,
} from "firebase/firestore";
import type { SubCategoryOption } from "@/types/category";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { getFirestoreDb } from "./client";

function parseSubCategory(id: string, data: DocumentData): SubCategoryOption {
  return {
    slug: data.slug ?? id,
    label: data.label ?? id,
    categorySlug: data.categorySlug ?? "",
    order: typeof data.order === "number" ? data.order : 0,
    active: data.active !== false,
    image: data.image ?? undefined,
  };
}

export async function fetchSubCategoriesFromFirestore(
  categorySlug?: string
): Promise<SubCategoryOption[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const col = collection(db, FIRESTORE_COLLECTIONS.subCategories);
  // Filtering by categorySlug while also ordering by `order` on Firestore's
  // side requires a composite index. Sort in memory instead so this works
  // without depending on a manually-provisioned Firestore index.
  const q = categorySlug
    ? query(col, where("categorySlug", "==", categorySlug))
    : query(col, orderBy("order", "asc"));

  const snap = await getDocs(q);
  const subCategories = snap.docs.map((d) => parseSubCategory(d.id, d.data()));
  return categorySlug ? subCategories.sort((a, b) => a.order - b.order) : subCategories;
}

export async function upsertSubCategoryInFirestore(
  subCategory: SubCategoryOption
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  const ref = doc(db, FIRESTORE_COLLECTIONS.subCategories, subCategory.slug);
  await setDoc(
    ref,
    { ...subCategory, updatedAt: new Date().toISOString() },
    { merge: true }
  );
}

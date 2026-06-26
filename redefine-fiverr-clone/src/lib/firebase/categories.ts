import { collection, doc, getDoc, getDocs, orderBy, query, setDoc, type DocumentData } from "firebase/firestore";
import type { Category } from "@/lib/categories-data";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { getFirestoreDb } from "./client";

function parseCategory(id: string, data: DocumentData): Category {
  return {
    slug: data.slug ?? id,
    label: data.label ?? id,
    order: typeof data.order === "number" ? data.order : 0,
    active: data.active !== false,
  };
}

export async function fetchCategoriesFromFirestore(): Promise<Category[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const snap = await getDocs(
    query(collection(db, FIRESTORE_COLLECTIONS.categories), orderBy("order", "asc"))
  );
  return snap.docs.map((d) => parseCategory(d.id, d.data()));
}

export async function upsertCategoryInFirestore(category: Category): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  const ref = doc(db, FIRESTORE_COLLECTIONS.categories, category.slug);
  await setDoc(ref, { ...category, updatedAt: new Date().toISOString() }, { merge: true });
}

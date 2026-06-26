import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  type DocumentData,
} from "firebase/firestore";
import type { Talent } from "@/lib/talents-data";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { getFirestoreDb } from "./client";

function parseTalent(id: string, data: DocumentData): Talent {
  const image = data.image === "https://i.pravatar.cc/300"
    ? `https://picsum.photos/seed/${data.slug ?? id}/300/300`
    : data.image ?? "";

  return {
    id: typeof data.id === "number" ? data.id : Number(data.id) || 0,
    slug: data.slug ?? id,
    name: data.name ?? "",
    title: data.title ?? "",
    expertArea: data.expertArea ?? "",
    timezone: data.timezone ?? "",
    location: data.location ?? "",
    cityState: data.cityState ?? "",
    company: data.company ?? "",
    memberSince: data.memberSince ?? "",
    description: data.description ?? "",
    fullBio: data.fullBio ?? "",
    skills: data.skills ?? [],
    expertiseTags: data.expertiseTags ?? [],
    image,
    available: data.available ?? true,
    moderationStatus:
      data.moderationStatus === "approved" || data.moderationStatus === "rejected"
        ? data.moderationStatus
        : "pending",
    hidden: data.hidden ?? false,
    categorySlugs: Array.isArray(data.categorySlugs) ? data.categorySlugs : ["digital-marketing"],
    subCategorySlug: typeof data.subCategorySlug === "string" ? data.subCategorySlug : undefined,
    projects: data.projects ?? [],
    workExperience: data.workExperience ?? [],
    education: data.education,
    certifications: data.certifications,
    skillsCategories: data.skillsCategories,
  };
}

export async function fetchTalentsFromFirestore(): Promise<Talent[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const snap = await getDocs(
    query(collection(db, FIRESTORE_COLLECTIONS.talents), orderBy("id", "asc"))
  );

  return snap.docs.map((d) => parseTalent(d.id, d.data()));
}

export async function fetchTalentBySlugFromFirestore(slug: string): Promise<Talent | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const ref = doc(db, FIRESTORE_COLLECTIONS.talents, slug);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return parseTalent(snap.id, snap.data());
}

export async function upsertTalentInFirestore(talent: Talent): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  const ref = doc(db, FIRESTORE_COLLECTIONS.talents, talent.slug);
  await setDoc(ref, { ...talent, updatedAt: new Date().toISOString() }, { merge: true });
}

export async function deleteTalentFromFirestore(slug: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  await deleteDoc(doc(db, FIRESTORE_COLLECTIONS.talents, slug));
}

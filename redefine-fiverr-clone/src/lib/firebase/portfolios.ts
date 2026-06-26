import { deleteDoc, doc, getDoc, setDoc, type DocumentData } from "firebase/firestore";
import type { TalentPortfolio } from "@/lib/portfolio-data";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { getFirestoreDb } from "./client";

function parsePortfolio(slug: string, data: DocumentData): TalentPortfolio {
  return {
    talentSlug: data.talentSlug ?? slug,
    talentName: data.talentName ?? "",
    talentTitle: data.talentTitle ?? "",
    talentImage: data.talentImage ?? "",
    projects: data.projects ?? [],
  };
}

export async function fetchPortfolioFromFirestore(talentSlug: string): Promise<TalentPortfolio | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const snap = await getDoc(doc(db, FIRESTORE_COLLECTIONS.portfolios, talentSlug));
  if (!snap.exists()) return null;
  return parsePortfolio(snap.id, snap.data());
}

export async function upsertPortfolioInFirestore(portfolio: TalentPortfolio): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  const ref = doc(db, FIRESTORE_COLLECTIONS.portfolios, portfolio.talentSlug);
  await setDoc(ref, { ...portfolio, updatedAt: new Date().toISOString() }, { merge: true });
}

export async function deletePortfolioFromFirestore(talentSlug: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  await deleteDoc(doc(db, FIRESTORE_COLLECTIONS.portfolios, talentSlug));
}

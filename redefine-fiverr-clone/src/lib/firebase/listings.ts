import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  where,
  deleteDoc,
  limit,
  type DocumentData,
  type QueryConstraint,
} from "firebase/firestore";
import type {
  Listing,
  RecentLaunch,
  ForumDiscussion,
  CategorySummary,
  PromotedListing,
  ListingFilters,
} from "@/types";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { getFirestoreDb } from "./client";

function parseListing(id: string, data: DocumentData): Listing {
  return {
    id: data.id ?? id,
    categoryId: String(data.categoryId ?? ""),
    categorySlug: String(data.categorySlug ?? ""),
    subcategoryId: String(data.subcategoryId ?? ""),
    subcategorySlug: String(data.subcategorySlug ?? ""),
    name: String(data.name ?? ""),
    slug: String(data.slug ?? ""),
    logo: String(data.logo ?? ""),
    coverImage: data.coverImage ?? null,
    tagline: String(data.tagline ?? ""),
    shortDescription: data.shortDescription ?? undefined,
    longDescription: data.longDescription ?? undefined,
    website: data.website ?? undefined,
    contactEmail: data.contactEmail ?? undefined,
    contactPhone: data.contactPhone ?? undefined,
    ratingAverage: typeof data.ratingAverage === "number" ? data.ratingAverage : 0,
    reviewCount: typeof data.reviewCount === "number" ? data.reviewCount : 0,
    categoryTags: Array.isArray(data.categoryTags) ? data.categoryTags : [],
    featureTags: Array.isArray(data.featureTags) ? data.featureTags : [],
    platformTags: Array.isArray(data.platformTags) ? data.platformTags : [],
    badges: Array.isArray(data.badges) ? data.badges : [],
    usedBy: data.usedBy ?? null,
    status: data.status ?? "draft",
    isFeatured: data.isFeatured === true,
    isVerified: data.isVerified === true,
    pricingModel: data.pricingModel ?? undefined,
    startingPrice: typeof data.startingPrice === "number" ? data.startingPrice : undefined,
    currency: data.currency ?? undefined,
    freeTrialAvailable: data.freeTrialAvailable === true,
    createdAt: String(data.createdAt ?? new Date().toISOString()),
    updatedAt: String(data.updatedAt ?? new Date().toISOString()),
    createdBy: data.createdBy ?? { id: "", name: "" },
    updatedBy: data.updatedBy ?? undefined,
  };
}

export async function fetchListingsFromFirestore(filters?: Partial<ListingFilters>): Promise<Listing[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  try {
    const constraints: QueryConstraint[] = [];
    if (filters?.categoryId) {
      constraints.push(where("categoryId", "==", filters.categoryId));
    }

    console.log("[fetchListingsFromFirestore] constraints:", constraints.map((c) => c.type));
    const snap = await getDocs(query(collection(db, FIRESTORE_COLLECTIONS.listings), ...constraints));
    console.log("[fetchListingsFromFirestore] raw docs:", snap.docs.length);
    let results = snap.docs.map((d) => parseListing(d.id, d.data()));
    console.log("[fetchListingsFromFirestore] parsed results:", results.length, results.map((r) => ({ name: r.name, cat: r.categoryId, sub: r.subcategoryId })));

    if (filters?.subcategoryId) {
      const before = results.length;
      const target = filters.subcategoryId;
      const uniqueSubIds = [...new Set(results.map((l) => l.subcategoryId))];
      console.log(
        "[fetchListingsFromFirestore] subcategoryId filter:", target,
        "| unique subcategoryId values in DB:", uniqueSubIds,
        "| do any match exactly?", uniqueSubIds.includes(target)
      );
      // Match exactly, OR if the stored slug is prefixed (e.g. "ops-vendors-hoarding-printing")
      // and the filter is the bare slug ("hoarding-printing"), accept the suffix match.
      results = results.filter(
        (l) =>
          l.subcategoryId === target ||
          l.subcategorySlug === target ||
          l.subcategoryId?.endsWith(`-${target}`) ||
          l.subcategorySlug?.endsWith(`-${target}`)
      );
      console.log("[fetchListingsFromFirestore] after subcategory filter:", results.length, "was:", before, "filter:", target);
    }

    results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (filters?.platform && filters.platform.length > 0) {
      results = results.filter((l) => l.platformTags?.some((p) => filters.platform?.includes(p)));
    }
    if (filters?.tags && filters.tags.length > 0) {
      results = results.filter((l) => l.featureTags?.some((t) => filters.tags?.includes(t)) || l.categoryTags?.some((t) => filters.tags?.includes(t)));
    }
    if (filters?.minRating) {
      results = results.filter((l) => l.ratingAverage >= filters.minRating!);
    }
    if (filters?.verifiedOnly) {
      results = results.filter((l) => l.isVerified);
    }
    if (filters?.featuredOnly) {
      results = results.filter((l) => l.isFeatured);
    }

    return results;
  } catch (err) {
    console.warn("[fetchListingsFromFirestore] query failed, returning empty:", err);
    return [];
  }
}

export async function fetchListingBySlug(slug: string): Promise<Listing | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const snap = await getDocs(
    query(collection(db, FIRESTORE_COLLECTIONS.listings), where("slug", "==", slug), limit(1))
  );
  if (snap.empty) return null;
  return parseListing(snap.docs[0].id, snap.docs[0].data());
}

export async function upsertListingInFirestore(listing: Listing): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  const ref = doc(db, FIRESTORE_COLLECTIONS.listings, listing.id);
  await setDoc(ref, { ...listing, updatedAt: new Date().toISOString() }, { merge: true });
}

export async function deleteListingFromFirestore(id: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured");

  const ref = doc(db, FIRESTORE_COLLECTIONS.listings, id);
  await deleteDoc(ref);
}

export async function fetchRecentLaunchesFromFirestore(categoryId?: string): Promise<RecentLaunch[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  try {
    const constraints: QueryConstraint[] = [orderBy("launchedAt", "desc")];
    if (categoryId) {
      constraints.push(where("categoryId", "==", categoryId));
    }

    const snap = await getDocs(query(collection(db, FIRESTORE_COLLECTIONS.recentLaunches), ...constraints));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: data.id ?? d.id,
        listingId: String(data.listingId ?? ""),
        name: String(data.name ?? ""),
        logo: String(data.logo ?? ""),
        tagline: String(data.tagline ?? ""),
        launchedAt: String(data.launchedAt ?? ""),
        timeAgo: String(data.timeAgo ?? ""),
        categoryId: String(data.categoryId ?? ""),
        subcategoryId: String(data.subcategoryId ?? ""),
      } as RecentLaunch;
    });
  } catch (err) {
    console.warn("[fetchRecentLaunchesFromFirestore] query failed, returning empty:", err);
    return [];
  }
}

export async function fetchForumDiscussionsFromFirestore(categoryId?: string): Promise<ForumDiscussion[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  try {
    const constraints: QueryConstraint[] = [orderBy("createdAt", "desc")];
    if (categoryId) {
      constraints.push(where("categoryId", "==", categoryId));
    }

    const snap = await getDocs(query(collection(db, FIRESTORE_COLLECTIONS.forumDiscussions), ...constraints));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: data.id ?? d.id,
        categoryId: data.categoryId ?? undefined,
        subcategoryId: data.subcategoryId ?? undefined,
        user: data.user ?? { id: "", name: "" },
        title: String(data.title ?? ""),
        excerpt: String(data.excerpt ?? ""),
        commentCount: Number(data.commentCount ?? 0),
        viewCount: Number(data.viewCount ?? 0),
        isVerifiedUser: data.isVerifiedUser === true,
        createdAt: String(data.createdAt ?? ""),
      } as ForumDiscussion;
    });
  } catch (err) {
    console.warn("[fetchForumDiscussionsFromFirestore] query failed, returning empty:", err);
    return [];
  }
}

export async function fetchCategorySummaryFromFirestore(
  categoryId: string,
  subcategoryId?: string
): Promise<CategorySummary | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  try {
    const constraints: QueryConstraint[] = [
      where("categoryId", "==", categoryId),
      orderBy("generatedAt", "desc"),
    ];

    const snap = await getDocs(query(collection(db, FIRESTORE_COLLECTIONS.categorySummaries), ...constraints));
    if (snap.empty) return null;
    const data = snap.docs[0].data();
    if (subcategoryId && data.subcategoryId !== subcategoryId) return null;
    if (data.isPublished !== true) return null;
    return {
      id: data.id ?? snap.docs[0].id,
      categoryId: String(data.categoryId ?? ""),
      subcategoryId: data.subcategoryId ?? undefined,
      content: String(data.content ?? ""),
      generatedBy: data.generatedBy ?? "ai",
      generatedAt: String(data.generatedAt ?? ""),
      updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
      isPublished: data.isPublished === true,
    } as CategorySummary;
  } catch (err) {
    console.warn("[fetchCategorySummaryFromFirestore] query failed, returning null:", err);
    return null;
  }
}

export async function fetchPromotedListingsFromFirestore(
  placement: string,
  categoryId?: string
): Promise<PromotedListing[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const constraints: QueryConstraint[] = [
    where("placement", "==", placement),
    where("isActive", "==", true),
  ];
  if (categoryId) {
    constraints.push(where("categoryId", "==", categoryId));
  }

  const snap = await getDocs(query(collection(db, FIRESTORE_COLLECTIONS.promotedListings), ...constraints));
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: data.id ?? d.id,
      listingId: String(data.listingId ?? ""),
      name: String(data.name ?? ""),
      logo: String(data.logo ?? ""),
      tagline: String(data.tagline ?? ""),
      categoryTags: Array.isArray(data.categoryTags) ? data.categoryTags : [],
      ctaLabel: String(data.ctaLabel ?? ""),
      ctaUrl: String(data.ctaUrl ?? ""),
      placement: data.placement ?? "top-category",
      startsAt: data.startsAt ? String(data.startsAt) : undefined,
      endsAt: data.endsAt ? String(data.endsAt) : undefined,
      isActive: data.isActive === true,
    } as PromotedListing;
  });
}

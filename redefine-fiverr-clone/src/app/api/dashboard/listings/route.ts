import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { requireSession } from "@/lib/auth/apiAuth";
import {
  fetchListingsFromFirestore,
} from "@/lib/firebase/listings";
import type { Listing, ListingFilters } from "@/types";
import { ACCESS_COOKIE } from "@/lib/auth/apiAuth";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { setFirestoreDocumentRest } from "@/lib/firebase/firestore-rest";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters: Partial<ListingFilters> = {};
    const categoryId = searchParams.get("categoryId");
    const subcategoryId = searchParams.get("subcategoryId");
    const sortBy = searchParams.get("sortBy") as ListingFilters["sortBy"] | null;
    const platform = searchParams.getAll("platform");
    const tags = searchParams.getAll("tags");
    const minRating = searchParams.get("minRating");
    const verifiedOnly = searchParams.get("verifiedOnly");
    const featuredOnly = searchParams.get("featuredOnly");

    console.log("[api/dashboard/listings GET] received filters →", {
      categoryId,
      subcategoryId,
      sortBy,
      platform,
      tags,
      minRating,
      verifiedOnly,
      featuredOnly,
    });

    if (categoryId) filters.categoryId = categoryId;
    if (subcategoryId) filters.subcategoryId = subcategoryId;
    if (sortBy) filters.sortBy = sortBy;
    if (platform.length) filters.platform = platform as ListingFilters["platform"];
    if (tags.length) filters.tags = tags;
    if (minRating) filters.minRating = Number(minRating);
    if (verifiedOnly) filters.verifiedOnly = verifiedOnly === "true";
    if (featuredOnly) filters.featuredOnly = featuredOnly === "true";

    const listings = await fetchListingsFromFirestore(filters);
    return NextResponse.json({ listings });
  } catch (error) {
    console.error("[api/dashboard/listings GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load listings" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const body = (await request.json()) as Listing;

    if (!body.name || !body.slug || !body.categoryId) {
      return NextResponse.json(
        { error: "name, slug, and categoryId are required" },
        { status: 400 }
      );
    }

    const listing: Listing = {
      ...body,
      id: body.id || crypto.randomUUID(),
      createdAt: body.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await setFirestoreDocumentRest(FIRESTORE_COLLECTIONS.listings, listing.id, listing, token);
    return NextResponse.json({ listing });
  } catch (error) {
    console.error("[api/dashboard/listings POST]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to save listing" }, { status: 500 });
  }
}

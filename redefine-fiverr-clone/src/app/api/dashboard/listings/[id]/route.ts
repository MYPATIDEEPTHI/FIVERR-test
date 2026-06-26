import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { requireSession } from "@/lib/auth/apiAuth";
import {
  fetchListingBySlug,
} from "@/lib/firebase/listings";
import { getFirestoreDb } from "@/lib/firebase/client";
import { doc, getDoc } from "firebase/firestore";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import type { Listing } from "@/types";
import { ACCESS_COOKIE } from "@/lib/auth/apiAuth";
import { deleteFirestoreDocumentRest, setFirestoreDocumentRest } from "@/lib/firebase/firestore-rest";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getFirestoreDb();
    let listing: Listing | null = null;

    if (db) {
      const ref = doc(db, FIRESTORE_COLLECTIONS.listings, id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        listing = { ...data, id: snap.id } as Listing;
      }
    }

    if (!listing) {
      listing = await fetchListingBySlug(id);
    }

    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }
    return NextResponse.json({ listing });
  } catch (error) {
    console.error("[api/dashboard/listings/[id] GET]", error);
    return NextResponse.json({ error: "Failed to load listing" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const { id } = await params;
    const body = (await request.json()) as Listing;

    const listing: Listing = {
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    };

    await setFirestoreDocumentRest(FIRESTORE_COLLECTIONS.listings, id, listing, token);
    return NextResponse.json({ listing });
  } catch (error) {
    console.error("[api/dashboard/listings/[id] PUT]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to update listing" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const { id } = await params;
    await deleteFirestoreDocumentRest(FIRESTORE_COLLECTIONS.listings, id, token);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("[api/dashboard/listings/[id] DELETE]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to delete listing" }, { status: 500 });
  }
}

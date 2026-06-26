import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { fetchPromotedListingsFromFirestore } from "@/lib/firebase/listings";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const placement = searchParams.get("placement") ?? "top-category";
    const categoryId = searchParams.get("categoryId") ?? undefined;
    const promotedListings = await fetchPromotedListingsFromFirestore(placement, categoryId);
    return NextResponse.json({ promotedListings });
  } catch (error) {
    console.error("[api/dashboard/promoted-listings GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load promoted listings" }, { status: 500 });
  }
}

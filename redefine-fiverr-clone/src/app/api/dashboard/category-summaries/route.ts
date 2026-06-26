import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { fetchCategorySummaryFromFirestore } from "@/lib/firebase/listings";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId") ?? "";
    const subcategoryId = searchParams.get("subcategoryId") ?? undefined;
    const summary = await fetchCategorySummaryFromFirestore(categoryId, subcategoryId);
    return NextResponse.json({ summary });
  } catch (error) {
    console.error("[api/dashboard/category-summaries GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load category summary" }, { status: 500 });
  }
}

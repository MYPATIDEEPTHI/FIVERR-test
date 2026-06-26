import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { fetchRecentLaunchesFromFirestore } from "@/lib/firebase/listings";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId") ?? undefined;
    const recentLaunches = await fetchRecentLaunchesFromFirestore(categoryId);
    return NextResponse.json({ recentLaunches });
  } catch (error) {
    console.error("[api/dashboard/recent-launches GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load recent launches" }, { status: 500 });
  }
}

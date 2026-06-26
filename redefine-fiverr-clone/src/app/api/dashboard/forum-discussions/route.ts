import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { fetchForumDiscussionsFromFirestore } from "@/lib/firebase/listings";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId") ?? undefined;
    const forumDiscussions = await fetchForumDiscussionsFromFirestore(categoryId);
    return NextResponse.json({ forumDiscussions });
  } catch (error) {
    console.error("[api/dashboard/forum-discussions GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load forum discussions" }, { status: 500 });
  }
}

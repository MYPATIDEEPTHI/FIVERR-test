import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ApiAuthError, requireSession } from "@/lib/auth/apiAuth";
import { getDefaultDashboardUserRows } from "@/lib/firebase/default-users";

export async function GET(request: NextRequest) {
  try {
    await requireSession(request);
    const users = getDefaultDashboardUserRows();
    return NextResponse.json({
      users,
      source: "defaults",
      message: "Server Admin SDK is disabled; the dashboard loads Firestore users with the client SDK.",
    });
  } catch (error) {
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    console.error("[api/dashboard/users GET]", error);
    const users = getDefaultDashboardUserRows();
    return NextResponse.json({
      users,
      source: "defaults",
      message: "Showing default users after a server error.",
    });
  }
}

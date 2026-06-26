import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getDashboardSnapshot } from "@/lib/data/dashboard-service";
import { requireSession } from "@/lib/auth/apiAuth";

export async function GET(request: NextRequest) {
  try {
    await requireSession(request);
    const data = await getDashboardSnapshot();
    return NextResponse.json(data);
  } catch (error) {
    console.error("[api/dashboard]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load dashboard data" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createTalent, getTalentsForAdmin } from "@/lib/data/dashboard-admin";
import { ACCESS_COOKIE, requireSession } from "@/lib/auth/apiAuth";

export async function GET(request: NextRequest) {
  try {
    await requireSession(request);
    const talents = await getTalentsForAdmin();
    return NextResponse.json({ talents });
  } catch (error) {
    console.error("[api/dashboard/talents GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load talents" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const body = await request.json();
    const talent = await createTalent({
      name: String(body.name ?? ""),
      title: String(body.title ?? ""),
      description: String(body.description ?? ""),
      image: String(body.image ?? ""),
      expertArea: body.expertArea ? String(body.expertArea) : undefined,
      timezone: body.timezone ? String(body.timezone) : undefined,
      location: body.location ? String(body.location) : undefined,
      cityState: body.cityState ? String(body.cityState) : undefined,
      company: body.company ? String(body.company) : undefined,
      memberSince: body.memberSince ? String(body.memberSince) : undefined,
      fullBio: body.fullBio ? String(body.fullBio) : undefined,
      skills: Array.isArray(body.skills) ? body.skills.map(String) : undefined,
      expertiseTags: Array.isArray(body.expertiseTags)
        ? body.expertiseTags.map(String)
        : undefined,
      available: typeof body.available === "boolean" ? body.available : undefined,
      moderationStatus:
        body.moderationStatus === "approved" || body.moderationStatus === "rejected"
          ? body.moderationStatus
          : undefined,
      hidden: typeof body.hidden === "boolean" ? body.hidden : undefined,
      categorySlugs: Array.isArray(body.categorySlugs)
        ? body.categorySlugs.map(String)
        : undefined,
    }, token);
    return NextResponse.json({ talent });
  } catch (error) {
    console.error("[api/dashboard/talents POST]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to create talent" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { deleteTalent, getTalentsForAdmin, saveTalent } from "@/lib/data/dashboard-admin";
import type { Talent } from "@/lib/talents-data";
import { ACCESS_COOKIE, requireSession } from "@/lib/auth/apiAuth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await requireSession(request);
    const { slug } = await params;
    const talents = await getTalentsForAdmin();
    const talent = talents.find((t) => t.slug === slug);
    if (!talent) {
      return NextResponse.json({ error: "Talent not found" }, { status: 404 });
    }
    return NextResponse.json({ talent });
  } catch (error) {
    console.error("[api/dashboard/talents full GET]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to load talent" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const talent = (await request.json()) as Talent;
    const talents = await getTalentsForAdmin();
    const existing = talents.find((t) => t.slug === slug);
    if (!existing) {
      return NextResponse.json({ error: "Talent not found" }, { status: 404 });
    }
    const updated: Talent = { ...existing, ...talent, slug: existing.slug, id: existing.id };
    await saveTalent(updated, token);
    return NextResponse.json({ talent: updated });
  } catch (error) {
    console.error("[api/dashboard/talents full PUT]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to save talent" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    await deleteTalent(slug, token);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("[api/dashboard/talents full DELETE]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to delete talent" }, { status: 500 });
  }
}

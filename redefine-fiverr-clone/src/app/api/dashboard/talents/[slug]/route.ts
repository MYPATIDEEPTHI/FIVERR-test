import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getTalentsForAdmin, saveTalent } from "@/lib/data/dashboard-admin";
import type { Talent } from "@/lib/talents-data";
import { ACCESS_COOKIE, requireSession } from "@/lib/auth/apiAuth";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const patch = (await request.json()) as Partial<Talent>;
    const talents = await getTalentsForAdmin();
    const existing = talents.find((t) => t.slug === slug);
    if (!existing) {
      return NextResponse.json({ error: "Talent not found" }, { status: 404 });
    }

    const updated: Talent = { ...existing, ...patch, slug: existing.slug, id: existing.id };
    await saveTalent(updated, token);
    return NextResponse.json({ talent: updated });
  } catch (error) {
    console.error("[api/dashboard/talents PATCH]", error);
    return NextResponse.json({ error: "Failed to update talent" }, { status: 500 });
  }
}

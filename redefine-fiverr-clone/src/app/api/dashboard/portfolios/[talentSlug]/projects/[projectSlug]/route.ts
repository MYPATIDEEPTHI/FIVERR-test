import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { deletePortfolioProject, savePortfolioProject } from "@/lib/data/dashboard-admin";
import type { PortfolioProjectDetail } from "@/lib/portfolio-data";
import { ACCESS_COOKIE, ApiAuthError } from "@/lib/auth/apiAuth";
import { requireSession } from "@/lib/auth/apiAuth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ talentSlug: string; projectSlug: string }> }
) {
  try {
    await requireSession(request);
    const { talentSlug, projectSlug } = await params;
    const { getPortfolioForAdmin } = await import("@/lib/data/dashboard-admin");
    const portfolio = await getPortfolioForAdmin(talentSlug);
    if (!portfolio) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }
    const project = portfolio.projects.find((p) => p.slug === projectSlug);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ portfolio, project });
  } catch (error) {
    console.error("[api/dashboard/portfolios project GET]", error);
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json({ error: "Failed to load project" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ talentSlug: string; projectSlug: string }> }
) {
  try {
    const { talentSlug, projectSlug } = await params;
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const project = (await request.json()) as PortfolioProjectDetail;
    const portfolio = await savePortfolioProject(talentSlug, projectSlug, project, token);
    const saved = portfolio.projects.find((p) => p.slug === projectSlug);
    return NextResponse.json({ portfolio, project: saved });
  } catch (error) {
    console.error("[api/dashboard/portfolios project PATCH]", error);
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json({ error: "Failed to save project" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ talentSlug: string; projectSlug: string }> }
) {
  try {
    const { talentSlug, projectSlug } = await params;
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const portfolio = await deletePortfolioProject(talentSlug, projectSlug, token);
    return NextResponse.json({ deleted: true, portfolio });
  } catch (error) {
    console.error("[api/dashboard/portfolios project DELETE]", error);
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}

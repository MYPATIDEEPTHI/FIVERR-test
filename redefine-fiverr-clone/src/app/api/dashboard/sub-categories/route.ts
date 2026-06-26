import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  getAllSubCategoriesForAdmin,
  getSubCategories,
} from "@/lib/data/sub-categories-service";
import type { SubCategoryOption } from "@/types/category";
import { ACCESS_COOKIE, requireSession } from "@/lib/auth/apiAuth";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { setFirestoreDocumentRest } from "@/lib/firebase/firestore-rest";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get("categorySlug");
    const subCategories = categorySlug
      ? await getSubCategories(categorySlug)
      : await getAllSubCategoriesForAdmin();
    return NextResponse.json({ subCategories });
  } catch (error) {
    console.error("[api/dashboard/sub-categories GET]", error);
    return NextResponse.json(
      { error: "Failed to load sub-categories" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const body = await request.json();

    const subCategory: SubCategoryOption = {
      slug: String(body.slug ?? ""),
      label: String(body.label ?? ""),
      categorySlug: String(body.categorySlug ?? ""),
      order: Number(body.order) || 99,
      active: body.active !== false,
      image: body.image ? String(body.image) : undefined,
    };

    if (!subCategory.slug || !subCategory.label || !subCategory.categorySlug) {
      return NextResponse.json(
        { error: "slug, label, and categorySlug are required" },
        { status: 400 }
      );
    }

    await setFirestoreDocumentRest(
      FIRESTORE_COLLECTIONS.subCategories,
      subCategory.slug,
      { ...subCategory, updatedAt: new Date().toISOString() },
      token
    );
    const subCategories = await getAllSubCategoriesForAdmin();
    return NextResponse.json({ subCategory, subCategories });
  } catch (error) {
    console.error("[api/dashboard/sub-categories POST]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json(
      { error: "Failed to save sub-category" },
      { status: 500 }
    );
  }
}

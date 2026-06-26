import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getAllCategoriesForAdmin } from "@/lib/data/categories-service";
import type { Category } from "@/lib/categories-data";
import { ACCESS_COOKIE, requireSession } from "@/lib/auth/apiAuth";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { setFirestoreDocumentRest } from "@/lib/firebase/firestore-rest";

export async function GET(request: NextRequest) {
  try {
    const categories = await getAllCategoriesForAdmin();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("[api/dashboard/categories GET]", error);
    return NextResponse.json({ error: "Failed to load categories" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireSession(request);
    const token = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
    const body = await request.json();

    const category: Category = {
      slug: String(body.slug ?? ""),
      label: String(body.label ?? ""),
      order: Number(body.order) || 99,
      active: body.active !== false,
    };
    if (!category.slug || !category.label) {
      return NextResponse.json({ error: "slug and label required" }, { status: 400 });
    }
    await setFirestoreDocumentRest(
      FIRESTORE_COLLECTIONS.categories,
      category.slug,
      { ...category, updatedAt: new Date().toISOString() },
      token
    );
    const categories = await getAllCategoriesForAdmin();
    return NextResponse.json({ category, categories });
  } catch (error) {
    console.error("[api/dashboard/categories POST]", error);
    if (typeof error === "object" && error && "statusCode" in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return NextResponse.json({ error: "Forbidden" }, { status: statusCode });
    }
    return NextResponse.json({ error: "Failed to save category" }, { status: 500 });
  }
}

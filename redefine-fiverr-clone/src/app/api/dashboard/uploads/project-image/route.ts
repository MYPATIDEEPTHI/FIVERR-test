import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ApiAuthError } from "@/lib/auth/apiAuth";
import { requireSession } from "@/lib/auth/apiAuth";
import { deleteFileFromS3ByUrl, uploadFileToS3 } from "@/lib/aws/s3";

export async function POST(request: NextRequest) {
  try {
    await requireSession(request);
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing image file." }, { status: 400 });
    }

    const imageUrl = await uploadFileToS3(file, "portfolio-projects");
    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error("[api/dashboard/uploads/project-image POST]", error);
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    const message = error instanceof Error ? error.message : "Failed to upload image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await requireSession(request);
    const body = (await request.json().catch(() => null)) as { imageUrl?: string } | null;
    const imageUrl = body?.imageUrl?.trim();

    if (!imageUrl) {
      return NextResponse.json({ error: "Missing imageUrl." }, { status: 400 });
    }

    await deleteFileFromS3ByUrl(imageUrl);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("[api/dashboard/uploads/project-image DELETE]", error);
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    const message = error instanceof Error ? error.message : "Failed to delete image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

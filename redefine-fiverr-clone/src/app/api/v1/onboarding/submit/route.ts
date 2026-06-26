import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: {
        code: "CLIENT_FIRESTORE_WRITE_REQUIRED",
        message: "Onboarding registration is written with the Firebase client SDK.",
      },
    },
    { status: 501 }
  );
}

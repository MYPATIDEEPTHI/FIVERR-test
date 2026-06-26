import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ApiAuthError, requireSession } from "@/lib/auth/apiAuth";

type UserAction = "approve" | "reject" | "hide" | "remove";

const ACTION_PERMISSION: Record<UserAction, string> = {
  approve: "onboarding.profile.approve",
  reject: "onboarding.profile.reject",
  hide: "onboarding.profile.approve",
  remove: "onboarding.profile.approve",
};

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ firebaseUid: string }> }
) {
  try {
    const { firebaseUid } = await context.params;
    const body = (await request.json()) as { action?: UserAction };
    const action = body.action;

    if (!action || !ACTION_PERMISSION[action]) {
      return NextResponse.json({ error: "Invalid action." }, { status: 400 });
    }

    await requireSession(request);
    void firebaseUid;

    return NextResponse.json(
      { error: "Server Admin SDK is disabled. Use the client Firestore action path." },
      { status: 503 }
    );
  } catch (error) {
    if (error instanceof ApiAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    console.error("[api/dashboard/users PATCH]", error);
    const message = error instanceof Error ? error.message : "Action failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

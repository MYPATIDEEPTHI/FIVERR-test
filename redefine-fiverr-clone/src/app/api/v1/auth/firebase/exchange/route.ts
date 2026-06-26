import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyFirebaseIdToken } from "@/lib/auth/verifyFirebaseIdToken";
import { setUserSession } from "@/lib/auth/sessionStore";
import { getOnboardingStatusForUser } from "@/lib/firebase/onboarding-status-rest";
import { getTenantIdForUser } from "@/lib/firebase/user-tenant-rest";
import { resolveTenantIdFromHost } from "@/lib/tenant";

const ACCESS_COOKIE = "fv_access_token";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

const STATUS_MESSAGES: Record<string, string> = {
  UNDER_REVIEW: "Your application is under review. Please wait for admin approval.",
  REJECTED: "Your application has been rejected by the admin.",
  HIDDEN: "Your account has been hidden by the admin.",
  REMOVED: "Your account has been removed by the admin.",
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as { firebaseIdToken?: string } | null;
    const firebaseIdToken = body?.firebaseIdToken;
    if (!firebaseIdToken) {
      return NextResponse.json(
        { error: { code: "BAD_REQUEST", message: "Missing firebaseIdToken." } },
        { status: 400 }
      );
    }

    const decoded = await verifyFirebaseIdToken(firebaseIdToken);
    const email = (decoded.email || "").trim().toLowerCase();
    const tenantId =
      (await getTenantIdForUser(firebaseIdToken, decoded.uid)) ??
      resolveTenantIdFromHost(request.headers.get("host"));
    if (!tenantId) {
      return NextResponse.json(
        { error: { code: "TENANT_NOT_FOUND", message: "Unable to resolve tenant id." } },
        { status: 400 }
      );
    }

    try {
      const applicationStatus = await getOnboardingStatusForUser(
        firebaseIdToken,
        decoded.uid,
        tenantId
      );

      if (applicationStatus !== null && applicationStatus !== "APPROVED") {
        const message =
          STATUS_MESSAGES[applicationStatus] ?? "Your application is awaiting admin approval.";
        return NextResponse.json(
          { error: { code: "ONBOARDING_NOT_APPROVED", message, applicationStatus } },
          { status: 403 }
        );
      }
    } catch {
      // If rules prevent this REST read, client Firestore hydration still controls access.
    }

    setUserSession(
      decoded.uid,
      { email, role: "USER", permissions: [], tenantId },
      SESSION_TTL_SECONDS
    );

    const response = NextResponse.json({
      success: true,
      user: {
        email,
        role: "USER",
        permissions: [],
      },
    });

    response.cookies.set(ACCESS_COOKIE, firebaseIdToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60,
      path: "/",
    });

    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Auth exchange failed.";
    return NextResponse.json(
      { error: { code: "INTERNAL_AUTH_ERROR", message } },
      { status: 500 }
    );
  }
}

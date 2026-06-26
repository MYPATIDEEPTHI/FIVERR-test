import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyFirebaseIdToken } from "@/lib/auth/verifyFirebaseIdToken";
import { getUserSession, setUserSession } from "@/lib/auth/sessionStore";

const ACCESS_COOKIE = "fv_access_token";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(ACCESS_COOKIE)?.value;
    if (!token) {
      return NextResponse.json(
        { error: { code: "REFRESH_DENIED", message: "Missing access token." } },
        { status: 401 }
      );
    }

    const decoded = await verifyFirebaseIdToken(token);
    const session = getUserSession(decoded.uid);

    if (!session) {
      return NextResponse.json(
        { error: { code: "REFRESH_DENIED", message: "Session not found. Please sign in again." } },
        { status: 401 }
      );
    }

    setUserSession(
      decoded.uid,
      {
        email: session.email,
        role: session.role,
        permissions: session.permissions,
        tenantId: session.tenantId,
      },
      SESSION_TTL_SECONDS
    );

    const response = NextResponse.json({ rotated: true });
    response.cookies.set(ACCESS_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60,
      path: "/",
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: { code: "REFRESH_DENIED", message: "Token expired. Please sign in again." } },
      { status: 401 }
    );
  }
}

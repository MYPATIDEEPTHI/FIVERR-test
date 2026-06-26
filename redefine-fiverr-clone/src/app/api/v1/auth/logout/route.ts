import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyFirebaseIdToken } from "@/lib/auth/verifyFirebaseIdToken";
import { clearUserSession } from "@/lib/auth/sessionStore";

const ACCESS_COOKIE = "fv_access_token";

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(ACCESS_COOKIE)?.value;
    if (token) {
      const decoded = await verifyFirebaseIdToken(token).catch(() => null);
      if (decoded) clearUserSession(decoded.uid);
    }
  } catch {
    // ignore errors on logout
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(ACCESS_COOKIE, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/",
  });
  return response;
}

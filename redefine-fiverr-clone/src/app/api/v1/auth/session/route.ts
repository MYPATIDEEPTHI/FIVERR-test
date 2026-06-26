import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAccessTokenFromRequest } from "@/lib/auth/session";

const ACCESS_COOKIE = "fv_access_token";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(ACCESS_COOKIE)?.value;
    if (!token) {
      return NextResponse.json({ authenticated: false, permissions: [] }, { status: 200 });
    }

    const payload = await verifyAccessTokenFromRequest({
      token,
      hostHeader: request.headers.get("host"),
    });

    return NextResponse.json({
      authenticated: true,
      user: {
        id: payload.sub,
        email: payload.email,
        role: (payload.role as string | undefined) ?? null,
      },
      tenantId: payload.tenantId ?? null,
      permissions: (payload.permissions as string[] | undefined) ?? [],
    });
  } catch {
    return NextResponse.json({ authenticated: false, permissions: [] }, { status: 200 });
  }
}


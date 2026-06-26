import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyFirebaseIdToken } from "@/lib/auth/verifyFirebaseIdToken";
import { ROUTES } from "@/lib/routes";

const ACCESS_COOKIE = "fv_access_token";
const PUBLIC_DASHBOARD_GET_PATHS = new Set([
  "/api/dashboard/category-summaries",
  "/api/dashboard/categories",
  "/api/dashboard/forum-discussions",
  "/api/dashboard/listings",
  "/api/dashboard/promoted-listings",
  "/api/dashboard/recent-launches",
  "/api/dashboard/sub-categories",
]);

function isPublicDashboardRead(request: NextRequest): boolean {
  if (request.method !== "GET" && request.method !== "HEAD") return false;

  const { pathname } = request.nextUrl;
  if (PUBLIC_DASHBOARD_GET_PATHS.has(pathname)) return true;

  return /^\/api\/dashboard\/listings\/[^/]+$/.test(pathname);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicAuthRoute = pathname === ROUTES.home || pathname === ROUTES.signIn;
  const token = request.cookies.get(ACCESS_COOKIE)?.value;

  // Always bypass Next.js internals and auth API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/v1/auth/") ||
    pathname.startsWith("/api/seed-firestore") ||
    isPublicDashboardRead(request)
  ) {
    return NextResponse.next();
  }

  // Redirect already-authenticated users away from the sign-in / home page
  if (isPublicAuthRoute && token) {
    try {
      await verifyFirebaseIdToken(token);
      return NextResponse.redirect(new URL(ROUTES.dashboard, request.url));
    } catch {
      // Token expired or invalid — fall through and show the public page
    }
  }

  const requiresAuth =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/api/dashboard") ||
    pathname.startsWith("/admin");

  if (!requiresAuth) return NextResponse.next();

  if (!token) {
    // Allow page render so the client-side AuthProvider can exchange a Firebase token
    if (pathname.startsWith("/api/dashboard")) {
      return NextResponse.json(
        { error: { code: "UNAUTHORIZED", message: "Missing access token." } },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  try {
    const decoded = await verifyFirebaseIdToken(token);

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("X-User-Id", decoded.uid);
    requestHeaders.set("X-User-Email", decoded.email);

    return NextResponse.next({ request: { headers: requestHeaders } });
  } catch {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: { code: "UNAUTHORIZED", message: "Token verification failed." } },
        { status: 401 }
      );
    }
    return NextResponse.redirect(new URL(`${ROUTES.signIn}?session=expired`, request.url));
  }
}

export const config = {
  matcher: ["/", "/sign-in", "/dashboard/:path*", "/api/dashboard/:path*", "/admin/:path*"],
};

import type { NextRequest } from "next/server";
import { verifyAccessTokenFromRequest } from "./session";

export const ACCESS_COOKIE = "fv_access_token";

export class ApiAuthError extends Error {
  public statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export async function requireSession(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) {
    throw new ApiAuthError("Missing access token.", 401);
  }

  try {
    return await verifyAccessTokenFromRequest({
      token,
      hostHeader: request.headers.get("host"),
    });
  } catch {
    throw new ApiAuthError("Invalid or expired token.", 401);
  }
}

export async function requirePermission(request: NextRequest, requiredPermission: string) {
  const payload = await requireSession(request);
  const permissions = (payload.permissions as string[] | undefined) ?? [];
  if (!permissions.includes(requiredPermission)) {
    throw new ApiAuthError("Insufficient permissions.", 403);
  }
  return payload;
}


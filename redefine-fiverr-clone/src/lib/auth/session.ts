import { verifyFirebaseIdToken } from "./verifyFirebaseIdToken";
import { getUserSession } from "./sessionStore";
import type { AppJwtPayload } from "@/types/auth";
import { resolveTenantIdFromHost } from "@/lib/tenant";

export type { AppJwtPayload } from "@/types/auth";

export async function verifyAccessTokenFromRequest(args: {
  token: string;
  hostHeader: string | null | undefined;
}): Promise<AppJwtPayload> {
  const decoded = await verifyFirebaseIdToken(args.token);
  const session = getUserSession(decoded.uid);
  const tenantId = session?.tenantId ?? resolveTenantIdFromHost(args.hostHeader);
  if (!tenantId) {
    throw new Error("Unable to resolve tenant id.");
  }

  return {
    sub: decoded.uid,
    email: decoded.email,
    role: session?.role ?? "USER",
    permissions: session?.permissions ?? [],
    tenantId,
  } as AppJwtPayload;
}

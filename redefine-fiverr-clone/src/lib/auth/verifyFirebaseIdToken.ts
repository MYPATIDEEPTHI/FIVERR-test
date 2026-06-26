import { createRemoteJWKSet, jwtVerify } from "jose";
import { getFirebaseProjectId } from "@/lib/firebase/config";
import type { VerifiedFirebaseToken } from "@/types/auth";
export type { VerifiedFirebaseToken } from "@/types/auth";

const FIREBASE_JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);

/** Verify a Firebase Auth ID token without the Admin SDK (uses Google JWKS). */
export async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseToken> {
  const projectId = getFirebaseProjectId();

  const { payload } = await jwtVerify(idToken, FIREBASE_JWKS, {
    issuer: `https://securetoken.google.com/${projectId}`,
    audience: projectId,
  });

  const uid = payload.sub;
  if (!uid) {
    throw new Error("Invalid Firebase token: missing subject.");
  }

  return {
    uid,
    email: typeof payload.email === "string" ? payload.email : "",
    emailVerified: payload.email_verified === true,
  };
}

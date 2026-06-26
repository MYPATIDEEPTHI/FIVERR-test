import { getFirebaseProjectId } from "./config";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { normalizeTenantId } from "@/lib/tenant";

type FirestoreFieldValue = { stringValue?: string };
type FirestoreDocument = {
  fields?: Record<string, FirestoreFieldValue>;
};

function encodePathSegment(segment: string): string {
  return encodeURIComponent(segment).replace(/%2F/g, "%2F");
}

export async function getTenantIdForUser(
  firebaseIdToken: string,
  uid: string
): Promise<string | null> {
  const projectId = getFirebaseProjectId();
  const collection = encodePathSegment(FIRESTORE_COLLECTIONS.users);
  const documentId = encodePathSegment(uid);
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${collection}/${documentId}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${firebaseIdToken}`,
    },
  });

  if (!res.ok) return null;

  const doc = (await res.json().catch(() => null)) as FirestoreDocument | null;
  const tenantId = doc?.fields?.tenantId?.stringValue;
  return normalizeTenantId(tenantId);
}

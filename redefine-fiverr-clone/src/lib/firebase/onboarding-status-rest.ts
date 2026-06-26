import { getFirebaseProjectId } from "./config";

type FirestoreStringValue = { stringValue: string };
type FirestoreFieldValue = FirestoreStringValue | { booleanValue: boolean } | { integerValue: string };
type FirestoreDocument = {
  name: string;
  fields: Record<string, FirestoreFieldValue>;
};
type FirestoreQueryResult = { document?: FirestoreDocument; readTime?: string }[];

/**
 * Reads the onboarding profile status for a user directly from the Firestore REST API,
 * authenticated with the user's own Firebase ID token. No Firebase Admin SDK required.
 */
export async function getOnboardingStatusForUser(
  firebaseIdToken: string,
  uid: string,
  tenantId: string
): Promise<string | null> {
  const projectId = getFirebaseProjectId();
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;

  const body = {
    structuredQuery: {
      from: [{ collectionId: "onboarding_profiles" }],
      where: {
        compositeFilter: {
          op: "AND",
          filters: [
            {
              fieldFilter: {
                field: { fieldPath: "firebaseUid" },
                op: "EQUAL",
                value: { stringValue: uid },
              },
            },
            {
              fieldFilter: {
                field: { fieldPath: "tenantId" },
                op: "EQUAL",
                value: { stringValue: tenantId },
              },
            },
          ],
        },
      },
      limit: 1,
    },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${firebaseIdToken}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) return null;

  const results = (await res.json()) as FirestoreQueryResult;
  const doc = results[0]?.document;
  if (!doc) return null;

  const statusField = doc.fields["status"];
  if (!statusField || !("stringValue" in statusField)) return null;
  return statusField.stringValue;
}

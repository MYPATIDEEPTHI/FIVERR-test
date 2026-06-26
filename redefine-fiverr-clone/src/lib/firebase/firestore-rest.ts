import { getFirebaseProjectId } from "./config";

type FirestoreValue =
  | { nullValue: null }
  | { booleanValue: boolean }
  | { integerValue: string }
  | { doubleValue: number }
  | { stringValue: string }
  | { arrayValue: { values?: FirestoreValue[] } }
  | { mapValue: { fields: Record<string, FirestoreValue> } };

function encodePathSegment(segment: string): string {
  return encodeURIComponent(segment).replace(/%2F/g, "%2F");
}

function toFirestoreValue(value: unknown): FirestoreValue | undefined {
  if (value === undefined) return undefined;
  if (value === null) return { nullValue: null };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") {
    if (Number.isInteger(value)) return { integerValue: String(value) };
    return { doubleValue: value };
  }
  if (typeof value === "string") return { stringValue: value };
  if (Array.isArray(value)) {
    const values = value
      .map((item) => toFirestoreValue(item))
      .filter((item): item is FirestoreValue => Boolean(item));
    return { arrayValue: values.length ? { values } : {} };
  }
  if (typeof value === "object") {
    const fields = toFirestoreFields(value as Record<string, unknown>);
    return { mapValue: { fields } };
  }
  return { stringValue: String(value) };
}

function toFirestoreFields(data: object): Record<string, FirestoreValue> {
  return Object.fromEntries(
    Object.entries(data as Record<string, unknown>)
      .map(([key, value]) => [key, toFirestoreValue(value)] as const)
      .filter((entry): entry is readonly [string, FirestoreValue] => Boolean(entry[1]))
  );
}

function documentUrl(collectionName: string, documentId: string): string {
  const projectId = getFirebaseProjectId();
  const path = `${encodePathSegment(collectionName)}/${encodePathSegment(documentId)}`;
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${path}`;
}

async function sendFirestoreRequest(
  url: string,
  token: string,
  init: RequestInit
): Promise<void> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: { message?: string } } | null;
    throw new Error(body?.error?.message ?? `Firestore REST request failed (${response.status}).`);
  }
}

export async function setFirestoreDocumentRest(
  collectionName: string,
  documentId: string,
  data: object,
  token: string
): Promise<void> {
  await sendFirestoreRequest(documentUrl(collectionName, documentId), token, {
    method: "PATCH",
    body: JSON.stringify({ fields: toFirestoreFields(data) }),
  });
}

export async function deleteFirestoreDocumentRest(
  collectionName: string,
  documentId: string,
  token: string
): Promise<void> {
  await sendFirestoreRequest(documentUrl(collectionName, documentId), token, {
    method: "DELETE",
  });
}

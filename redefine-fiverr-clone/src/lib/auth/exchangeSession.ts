/** Exchange a Firebase ID token for a Firebase-backed session cookie. */
export async function exchangeFirebaseIdToken(firebaseIdToken: string): Promise<{
  ok: boolean;
  status: number;
  message?: string;
  applicationStatus?: string;
}> {
  const res = await fetch("/api/v1/auth/firebase/exchange", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ firebaseIdToken }),
  });

  if (res.ok) return { ok: true, status: res.status };

  const data = (await res.json().catch(() => null)) as
    | { error?: { message?: string; applicationStatus?: string } }
    | null;

  return {
    ok: false,
    status: res.status,
    message: data?.error?.message ?? `Token exchange failed (${res.status}).`,
    applicationStatus: data?.error?.applicationStatus,
  };
}

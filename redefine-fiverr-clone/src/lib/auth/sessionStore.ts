type SessionData = {
  uid: string;
  email: string;
  role: string;
  permissions: string[];
  tenantId: string;
  expiresAtMs: number;
};

type SessionStore = Map<string, SessionData>;

function getStore(): SessionStore {
  const g = globalThis as unknown as { __fv_session_store?: SessionStore };
  if (!g.__fv_session_store) g.__fv_session_store = new Map();
  return g.__fv_session_store;
}

export function setUserSession(
  uid: string,
  data: { email: string; role: string; permissions: string[]; tenantId: string },
  ttlSeconds: number
): void {
  getStore().set(uid, { uid, ...data, expiresAtMs: Date.now() + ttlSeconds * 1000 });
}

export function getUserSession(uid: string): SessionData | null {
  const store = getStore();
  const session = store.get(uid);
  if (!session) return null;
  if (session.expiresAtMs <= Date.now()) {
    store.delete(uid);
    return null;
  }
  return session;
}

export function clearUserSession(uid: string): void {
  getStore().delete(uid);
}

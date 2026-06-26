"use client";

import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { exchangeFirebaseIdToken } from "@/lib/auth/exchangeSession";
import { signOutUser, subscribeToAuthState } from "@/lib/firebase/auth";
import type { User } from "@/lib/firebase/auth";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { ensureFirebaseAuthPersistence, getFirestoreDb } from "@/lib/firebase/client";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import {
  getRolePermissionOverridesClient,
  type RolePermissionMap,
} from "@/lib/firebase/role-permissions-client";
import { ROUTES } from "@/lib/routes";
import type { AuthContextValue } from "@/types";

const AuthContext = createContext<AuthContextValue>({
  authenticated: false,
  user: null,
  role: null,
  permissions: [],
  tenantId: null,
  loading: true,
});

const AUTH_ROLE_UPDATED_EVENT = "dashboard:auth-role-updated";

type AuthRoleUpdatedDetail = {
  role: string | null;
  permissions: string[];
};

function resolveRolePermissionsFromFirestore(
  role: string | null | undefined,
  dbOverrides: RolePermissionMap | null
): string[] {
  const roleKey = (role ?? "USER").toUpperCase() as keyof RolePermissionMap;
  const override = dbOverrides?.[roleKey];
  return Array.isArray(override) ? Array.from(new Set(override)) : [];
}

async function readFirestoreUser(
  uid: string,
  email?: string | null,
  tenantId?: string | null
): Promise<{ role: string; permissions: string[] } | null> {
  try {
    const db = getFirestoreDb();
    if (!db) return null;
    const snap = await getDoc(doc(db, FIRESTORE_COLLECTIONS.users, uid));
    if (snap.exists()) {
      const data = snap.data() as { role?: string; permissions?: string[] };
      return {
        role: data.role ?? "USER",
        permissions: Array.isArray(data.permissions) ? data.permissions : [],
      };
    }

    const normalizedEmail = (email ?? "").trim().toLowerCase();
    if (!normalizedEmail) return null;

    let byEmailQuery = query(
      collection(db, FIRESTORE_COLLECTIONS.users),
      where("email", "==", normalizedEmail)
    );
    if (tenantId) {
      byEmailQuery = query(
        collection(db, FIRESTORE_COLLECTIONS.users),
        where("email", "==", normalizedEmail),
        where("tenantId", "==", tenantId)
      );
    }
    const byEmailSnap = await getDocs(byEmailQuery);
    if (byEmailSnap.empty) return null;
    const data = byEmailSnap.docs[0].data() as { role?: string; permissions?: string[] };
    return {
      role: data.role ?? "USER",
      permissions: Array.isArray(data.permissions) ? data.permissions : [],
    };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [tenantId, setTenantId] = useState<string | null>(null);
  const [dbRoleOverrides, setDbRoleOverrides] = useState<RolePermissionMap | null>(null);
  const dbRoleOverridesRef = useRef(dbRoleOverrides);
  dbRoleOverridesRef.current = dbRoleOverrides;
  const [loading, setLoading] = useState(true);
  const [authResolved, setAuthResolved] = useState(false);

  function isOnboardingApplyPath(): boolean {
    if (typeof window === "undefined") return false;
    return window.location.pathname === ROUTES.onboardingApply;
  }

  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};

    async function initAuth() {
      await ensureFirebaseAuthPersistence();
      if (!active) return;

      unsubscribe = subscribeToAuthState((nextUser) => {
        if (!active) return;
        setUser(nextUser);
        setAuthResolved(true);
      });
    }

    void initAuth();

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    let alive = true;

    async function fetchSessionState(allowRefresh: boolean) {
      const sessionRes = await fetch("/api/v1/auth/session", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
      });

      if (!sessionRes.ok) {
        throw new Error(`Session fetch failed (${sessionRes.status}).`);
      }

      const sessionData = (await sessionRes.json()) as {
        authenticated: boolean;
        user: { id: string; email: string; role: string | null } | null;
        tenantId: string | null;
        permissions: string[];
      };

      if (sessionData.authenticated) {
        return sessionData;
      }

      if (!allowRefresh) {
        return sessionData;
      }

      const refreshRes = await fetch("/api/v1/auth/refresh", {
        method: "POST",
        credentials: "include",
      });
      if (!refreshRes.ok) {
        return sessionData;
      }

      const refreshedSessionRes = await fetch("/api/v1/auth/session", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
      });
      if (!refreshedSessionRes.ok) {
        throw new Error(`Session fetch failed (${refreshedSessionRes.status}).`);
      }

      return (await refreshedSessionRes.json()) as typeof sessionData;
    }

    function applySessionState(sessionData: {
      authenticated: boolean;
      user: { id: string; email: string; role: string | null } | null;
      tenantId: string | null;
      permissions: string[];
    }) {
      setAuthenticated(sessionData.authenticated);
      const nextRole = sessionData.user?.role ?? null;
      setRole(nextRole);
      const effectivePermissions = Array.from(
        new Set([
          ...(sessionData.permissions ?? []),
          ...resolveRolePermissionsFromFirestore(nextRole, dbRoleOverridesRef.current),
        ])
      );
      setPermissions(effectivePermissions);
      setTenantId(sessionData.tenantId ?? null);

      if (sessionData.authenticated && sessionData.user?.email && sessionData.user.id) {
        localStorage.setItem(
          "currentUser",
          JSON.stringify({ email: sessionData.user.email, uid: sessionData.user.id })
        );
      }
    }

    function clearSessionState() {
      setAuthenticated(false);
      setRole(null);
      setPermissions([]);
      setTenantId(null);
      localStorage.removeItem("currentUser");
    }

    async function hydrateAppSession(firebaseUser: User) {
      const idToken = await firebaseUser.getIdToken();
      const exchange = await exchangeFirebaseIdToken(idToken);

      if (!exchange.ok) {
        // Always sign out on any auth failure so no stale Firebase session remains
        await signOutUser();
        throw new Error(exchange.message ?? `Token exchange failed (${exchange.status}).`);
      }

      // Pass false — the exchange just set a fresh cookie, no need to hit the refresh endpoint.
      const sessionData = await fetchSessionState(false);

      if (!alive) return;
      applySessionState(sessionData);

      const firestoreUser = await readFirestoreUser(
        firebaseUser.uid,
        firebaseUser.email,
        sessionData.tenantId
      );
      if (!alive) return;
      if (firestoreUser) {
        const effectivePerms = Array.from(
          new Set([
            ...resolveRolePermissionsFromFirestore(firestoreUser.role, dbRoleOverridesRef.current),
            ...firestoreUser.permissions,
          ])
        );
        setRole(firestoreUser.role);
        setPermissions(effectivePerms);
      }
    }

    async function run() {
      try {
        if (!authResolved) {
          return;
        }

        if (!user) {
          clearSessionState();
          return;
        }

        // During sign-up on /onboarding/apply we sign out before dashboard; skip auto-exchange there.
        if (isOnboardingApplyPath()) return;

        // Always exchange the Firebase token first so the session cookie is set before
        // any dashboard API request fires. The old path checked for an existing session
        // first, but on Vercel serverless the in-memory session store is per-instance —
        // a cold start returns no session even with a valid cookie, causing all subsequent
        // dashboard calls to receive 401 before the cookie could be refreshed.
        await hydrateAppSession(user);
      } catch {
        if (!alive) return;
        clearSessionState();
      } finally {
        if (!alive) return;
        if (authResolved) {
          setLoading(false);
        }
      }
    }

    // While hydrating, keep UI guarded.
    setLoading(true);
    void run();

    return () => {
      alive = false;
    };
  }, [authResolved, user]);

  useEffect(() => {
    let active = true;

    async function loadDbOverrides() {
      if (!tenantId || !user?.uid) {
        setDbRoleOverrides(null);
        return;
      }
      try {
        const overrides = await getRolePermissionOverridesClient(tenantId);
        if (!active) return;
        setDbRoleOverrides(overrides);
      } catch {
        if (!active) return;
        setDbRoleOverrides(null);
      }
    }

    void loadDbOverrides();
    return () => {
      active = false;
    };
  }, [tenantId, user?.uid]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onRoleUpdated = (event: Event) => {
      const customEvent = event as CustomEvent<AuthRoleUpdatedDetail>;
      const nextRole = customEvent.detail?.role ?? null;
      const nextPermissions = Array.isArray(customEvent.detail?.permissions)
        ? customEvent.detail.permissions
        : [];

      setRole(nextRole);
      setPermissions(Array.from(new Set(nextPermissions)));
    };

    window.addEventListener(AUTH_ROLE_UPDATED_EVENT, onRoleUpdated);
    return () => {
      window.removeEventListener(AUTH_ROLE_UPDATED_EVENT, onRoleUpdated);
    };
  }, []);

  const value = useMemo(
    () => ({ authenticated, user, role, permissions, tenantId, loading }),
    [authenticated, user, role, permissions, tenantId, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}

"use client";

import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { collection, getDocs, query, updateDoc, where } from "firebase/firestore";
import { getFirestoreDb } from "./client";
import { FIRESTORE_COLLECTIONS } from "./collections";

export type RoleName = "USER" | "MANAGER" | "ADMIN";
export type RolePermissionMap = Record<RoleName, string[]>;

type StoredRolePermissionOverrides = {
  tenantId: string;
  overrides: RolePermissionMap;
  updatedAt: string;
};

function normalizeRolePermissionMap(input: Partial<RolePermissionMap> | undefined): RolePermissionMap {
  return {
    USER: Array.isArray(input?.USER) ? Array.from(new Set(input.USER)) : [],
    MANAGER: Array.isArray(input?.MANAGER) ? Array.from(new Set(input.MANAGER)) : [],
    ADMIN: Array.isArray(input?.ADMIN) ? Array.from(new Set(input.ADMIN)) : [],
  };
}

export async function getRolePermissionOverridesClient(
  tenantId: string
): Promise<RolePermissionMap | null> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firestore is not available in the client.");

  const snap = await getDoc(doc(db, FIRESTORE_COLLECTIONS.rolePermissionOverrides, tenantId));
  if (!snap.exists()) return null;

  const data = snap.data() as Partial<StoredRolePermissionOverrides>;
  return normalizeRolePermissionMap(data.overrides);
}

export async function saveRolePermissionOverridesClient(
  tenantId: string,
  overrides: RolePermissionMap
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firestore is not available in the client.");

  await setDoc(doc(db, FIRESTORE_COLLECTIONS.rolePermissionOverrides, tenantId), {
    tenantId,
    overrides: normalizeRolePermissionMap(overrides),
    updatedAt: new Date().toISOString(),
  });
}

export async function clearRolePermissionOverridesClient(tenantId: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firestore is not available in the client.");
  await deleteDoc(doc(db, FIRESTORE_COLLECTIONS.rolePermissionOverrides, tenantId));
}

export async function syncRolePermissionsToUsersClient(
  tenantId: string,
  overrides: RolePermissionMap
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firestore is not available in the client.");

  const roleEntries: RoleName[] = ["USER", "MANAGER", "ADMIN"];
  const now = new Date().toISOString();

  for (const role of roleEntries) {
    const usersSnap = await getDocs(
      query(
        collection(db, FIRESTORE_COLLECTIONS.users),
        where("tenantId", "==", tenantId),
        where("role", "==", role)
      )
    );

    await Promise.all(
      usersSnap.docs.map((userDoc) =>
        updateDoc(doc(db, FIRESTORE_COLLECTIONS.users, userDoc.id), {
          permissions: overrides[role],
          updated_at: now,
        })
      )
    );
  }
}

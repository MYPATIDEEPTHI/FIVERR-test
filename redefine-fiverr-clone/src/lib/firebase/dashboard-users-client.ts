import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  FIRESTORE_COLLECTIONS,
  type OnboardingProfileStatus,
  type UserRole,
} from "./collections";
import { getFirestoreDb } from "./client";
import { CLIENT_DEFAULT_USERS } from "./default-users-display";
import type { DashboardUserRow } from "./dashboard-user-types";
import { DEFAULT_USER_PERMISSIONS } from "./user-permissions";
import { getRolePermissionOverridesClient } from "./role-permissions-client";
import type { DashboardClientUserAction, DashboardUserEditInput } from "@/types";
import { requireTenantIdClient } from "@/lib/tenant";
export type { DashboardClientUserAction, DashboardUserEditInput };

interface ClientFirestoreUser {
  firebaseUid: string;
  email: string;
  displayName: string;
  phone?: string;
  role?: string;
  tenantId: string;
  status: "active" | "inactive";
  disabled: boolean;
  hidden?: boolean;
  created_at: string;
}

interface ClientOnboardingProfileRecord {
  id: string;
  firebaseUid: string;
  ownerName: string;
  email: string;
  companyName: string;
  companyId: string;
  phone: string;
  description: string;
  website: string | null;
  status: OnboardingProfileStatus;
  createdAt: string;
}

const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: "Administrator",
  MANAGER: "Manager",
  USER: "Partner User",
};

async function resolvePermissionsForRole(
  tenantId: string,
  role: UserRole,
  accountStatus: DashboardUserRow["accountStatus"]
): Promise<string[]> {
  if (accountStatus !== "active") return DEFAULT_USER_PERMISSIONS;
  const overrides = await getRolePermissionOverridesClient(tenantId);
  return Array.from(new Set(overrides?.[role] ?? []));
}

async function resolveStatusPatch(
  tenantId: string,
  status: DashboardUserEditInput["currentStatus"],
  role: UserRole
): Promise<{
  profileStatus: OnboardingProfileStatus;
  accountStatus: "active" | "inactive";
  hidden: boolean;
  disabled: boolean;
  permissions: string[];
}> {
  if (status === "APPROVED") {
    return {
      profileStatus: "APPROVED",
      accountStatus: "active",
      hidden: false,
      disabled: false,
      permissions: await resolvePermissionsForRole(tenantId, role, "active"),
    };
  }

  if (status === "UNDER_REVIEW") {
    return {
      profileStatus: "UNDER_REVIEW",
      accountStatus: "inactive",
      hidden: false,
      disabled: true,
      permissions: DEFAULT_USER_PERMISSIONS,
    };
  }

  if (status === "HIDDEN") {
    return {
      profileStatus: "APPROVED",
      accountStatus: "inactive",
      hidden: true,
      disabled: true,
      permissions: [],
    };
  }

  if (status === "REMOVED") {
    return {
      profileStatus: "REJECTED",
      accountStatus: "inactive",
      hidden: true,
      disabled: true,
      permissions: [],
    };
  }

  return {
    profileStatus: "REJECTED",
    accountStatus: "inactive",
    hidden: false,
    disabled: true,
    permissions: [],
  };
}

function mergeClientDefaults(rows: DashboardUserRow[]): DashboardUserRow[] {
  const byEmail = new Map<string, DashboardUserRow>();

  for (const row of CLIENT_DEFAULT_USERS) {
    byEmail.set(row.email.toLowerCase(), row);
  }

  for (const row of rows) {
    const key = row.email.toLowerCase();
    const existing = byEmail.get(key);

    if (existing) {
      byEmail.set(key, {
        ...row,
        isDefault: existing.isDefault,
        role: row.role ?? existing.role,
        ownerName: row.ownerName !== "-" ? row.ownerName : existing.ownerName,
      });
      continue;
    }

    byEmail.set(key, { ...row, isDefault: false });
  }

  return Array.from(byEmail.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

async function getProfileDocByFirebaseUid(tenantId: string, firebaseUid: string) {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error("Firestore is not available in the client.");
  }

  const snap = await getDocs(
    query(
      collection(db, FIRESTORE_COLLECTIONS.onboardingProfiles),
      where("tenantId", "==", tenantId),
      where("firebaseUid", "==", firebaseUid)
    )
  );

  return snap.docs[0] ?? null;
}

async function getDashboardUserRowByUid(
  firebaseUid: string,
  tenantId = requireTenantIdClient()
): Promise<DashboardUserRow> {
  const rows = await listDashboardUsersClient(tenantId);
  const row = rows.find((item) => item.firebaseUid === firebaseUid);

  if (!row) {
    throw new Error("User not found after update.");
  }

  return row;
}

export async function listDashboardUsersClient(
  tenantId = requireTenantIdClient()
): Promise<DashboardUserRow[]> {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error("Firestore is not available in the client.");
  }

  const [usersSnap, profilesSnap] = await Promise.all([
    getDocs(query(collection(db, FIRESTORE_COLLECTIONS.users), where("tenantId", "==", tenantId))),
    getDocs(
      query(collection(db, FIRESTORE_COLLECTIONS.onboardingProfiles), where("tenantId", "==", tenantId))
    ),
  ]);

  const users = usersSnap.docs.map(
    (record) => ({ ...record.data(), firebaseUid: record.id } as ClientFirestoreUser)
  );
  const profiles = profilesSnap.docs.map(
    (record) => ({ id: record.id, ...record.data() } as ClientOnboardingProfileRecord)
  );

  const profileByUid = new Map(profiles.map((profile) => [profile.firebaseUid, profile]));

  const rows: DashboardUserRow[] = users.map((user) => {
    const profile = profileByUid.get(user.firebaseUid);

    return {
      firebaseUid: user.firebaseUid,
      profileId: profile?.id ?? null,
      ownerName: profile?.ownerName ?? user.displayName,
      email: user.email,
      phone: profile?.phone ?? user.phone ?? "-",
      companyName: profile?.companyName ?? "-",
      companyId: profile?.companyId ?? "-",
      description: profile?.description ?? "-",
      website: profile?.website ?? null,
      profileStatus: (profile?.status ?? "-") as DashboardUserRow["profileStatus"],
      accountStatus: user.status,
      hidden: user.hidden ?? false,
      disabled: user.disabled,
      createdAt: profile?.createdAt ?? user.created_at,
      role: user.role,
    };
  });

  for (const profile of profiles) {
    if (users.some((user) => user.firebaseUid === profile.firebaseUid)) continue;

    rows.push({
      firebaseUid: profile.firebaseUid,
      profileId: profile.id,
      ownerName: profile.ownerName,
      email: profile.email,
      phone: profile.phone,
      companyName: profile.companyName,
      companyId: profile.companyId,
      description: profile.description,
      website: profile.website,
      profileStatus: profile.status,
      accountStatus: "inactive",
      hidden: false,
      disabled: true,
      createdAt: profile.createdAt,
    });
  }

  return mergeClientDefaults(rows);
}

export async function applyDashboardUserActionClient(
  firebaseUid: string,
  action: DashboardClientUserAction,
  tenantId = requireTenantIdClient()
): Promise<DashboardUserRow> {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error("Firestore is not available in the client.");
  }

  const now = new Date().toISOString();
  const userRef = doc(db, FIRESTORE_COLLECTIONS.users, firebaseUid);
  const profileDoc = await getProfileDocByFirebaseUid(tenantId, firebaseUid);

  if (action === "approve") {
    if (profileDoc) {
      await updateDoc(profileDoc.ref, { status: "APPROVED", updatedAt: now });
    }
    await setDoc(
      userRef,
      {
        status: "active",
        disabled: false,
        hidden: false,
        permissions: await resolvePermissionsForRole(tenantId, "USER", "active"),
        updated_at: now,
      },
      { merge: true }
    );
  }

  if (action === "reject") {
    if (profileDoc) {
      await updateDoc(profileDoc.ref, { status: "REJECTED", updatedAt: now });
    }
    await setDoc(
      userRef,
      {
        status: "inactive",
        disabled: true,
        hidden: false,
        permissions: [],
        updated_at: now,
      },
      { merge: true }
    );
  }

  if (action === "hide") {
    await setDoc(
      userRef,
      {
        hidden: true,
        disabled: true,
        updated_at: now,
      },
      { merge: true }
    );
  }

  if (action === "remove") {
    if (profileDoc) {
      await updateDoc(profileDoc.ref, { status: "REJECTED", updatedAt: now });
    }
    await setDoc(
      userRef,
      {
        status: "inactive",
        disabled: true,
        hidden: true,
        permissions: [],
        updated_at: now,
      },
      { merge: true }
    );
  }

  return getDashboardUserRowByUid(firebaseUid, tenantId);
}

export async function updateDashboardUserClient(
  row: DashboardUserRow,
  input: DashboardUserEditInput,
  tenantId = requireTenantIdClient()
): Promise<DashboardUserRow> {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error("Firestore is not available in the client.");
  }

  const now = new Date().toISOString();
  const ownerName = input.ownerName.trim();
  const role = input.role;
  const phone = input.phone.trim();
  const companyName = input.companyName.trim();
  const companyId = input.companyId.trim();
  const description = input.description.trim();
  const website = input.website.trim();
  const statusPatch = await resolveStatusPatch(tenantId, input.currentStatus, role);

  await setDoc(
    doc(db, FIRESTORE_COLLECTIONS.users, row.firebaseUid),
    {
      displayName: ownerName,
      role,
      role_id: role.toLowerCase(),
      role_name: ROLE_LABELS[role],
      phone,
      status: statusPatch.accountStatus,
      hidden: statusPatch.hidden,
      disabled: statusPatch.disabled,
      permissions: statusPatch.permissions,
      updated_at: now,
    },
    { merge: true }
  );

  if (row.profileId) {
    await updateDoc(doc(db, FIRESTORE_COLLECTIONS.onboardingProfiles, row.profileId), {
      ownerName,
      phone,
      companyName,
      companyId,
      description,
      website: website || null,
      status: statusPatch.profileStatus,
      updatedAt: now,
    });
  } else {
    await addDoc(collection(db, FIRESTORE_COLLECTIONS.onboardingProfiles), {
      tenantId,
      firebaseUid: row.firebaseUid,
      ownerName,
      email: row.email,
      companyName,
      companyId,
      phone,
      description,
      website: website || null,
      status: statusPatch.profileStatus,
      createdAt: row.createdAt || now,
      updatedAt: now,
    });
  }

  return getDashboardUserRowByUid(row.firebaseUid, tenantId);
}

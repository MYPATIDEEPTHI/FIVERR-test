import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { FIRESTORE_COLLECTIONS } from "./collections";
import { getFirestoreDb } from "./client";
import type { CreateOnboardingProfileInput } from "@/types/firebase";
import { DEFAULT_USER_PERMISSIONS } from "./user-permissions";
import { requireTenantIdClient } from "@/lib/tenant";

function splitOwnerName(ownerName: string): { first_name: string; last_name: string } {
  const parts = ownerName.trim().split(/\s+/);
  return {
    first_name: parts[0] || ownerName,
    last_name: parts.slice(1).join(" ") || "",
  };
}

/** Client-side Firestore write using the signed-in Firebase user. */
export async function persistOnboardingRegistrationClient(
  input: CreateOnboardingProfileInput
): Promise<{ profileId: string }> {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error("Firestore is not available. Check Firebase client configuration.");
  }

  const tenantId = requireTenantIdClient(input.tenantId);
  const now = new Date().toISOString();

  const duplicateQuery = query(
    collection(db, FIRESTORE_COLLECTIONS.onboardingProfiles),
    where("tenantId", "==", tenantId),
    where("companyId", "==", input.companyId),
    limit(1)
  );
  const duplicateSnap = await getDocs(duplicateQuery);
  if (!duplicateSnap.empty) {
    throw new Error("A company with this registration ID already exists for this tenant.");
  }

  const { first_name, last_name } = splitOwnerName(input.ownerName);
  const email = input.email.trim().toLowerCase();
  const profileStatus = "UNDER_REVIEW";
  const userPermissions = DEFAULT_USER_PERMISSIONS;

  const userRef = doc(db, FIRESTORE_COLLECTIONS.users, input.firebaseUid);
  await setDoc(
    userRef,
    {
      id: input.firebaseUid,
      uid: input.firebaseUid,
      firebaseUid: input.firebaseUid,
      email,
      displayName: input.ownerName,
      first_name,
      last_name,
      phone: input.phone,
      role: "USER",
      role_id: "user",
      role_name: "Partner User",
      tenantId,
      permissions: userPermissions,
      status: "active",
      disabled: false,
      hidden: false,
      created_at: now,
      updated_at: now,
    },
    { merge: true }
  );

  const profileRef = doc(collection(db, FIRESTORE_COLLECTIONS.onboardingProfiles));
  await setDoc(profileRef, {
    tenantId,
    firebaseUid: input.firebaseUid,
    ownerName: input.ownerName,
    email,
    companyName: input.companyName,
    companyId: input.companyId,
    phone: input.phone,
    description: input.description,
    website: input.website?.trim() || null,
    status: profileStatus,
    createdAt: now,
    updatedAt: now,
  });

  await addDoc(collection(db, FIRESTORE_COLLECTIONS.statusHistory), {
    profileId: profileRef.id,
    tenantId,
    fromStatus: null,
    toStatus: profileStatus,
    changedByUserId: input.firebaseUid,
    changedAt: now,
    metadata: { source: "onboarding_apply_client" },
  });

  await addDoc(collection(db, FIRESTORE_COLLECTIONS.activityLogs), {
    tenantId,
    profileId: profileRef.id,
    actorUserId: input.firebaseUid,
    actionKey: "onboarding.submitted",
    actionType: "SYSTEM_TRACE",
    payload: {
      companyName: input.companyName,
      companyId: input.companyId,
      email: input.email,
    },
    createdAt: now,
  });

  return { profileId: profileRef.id };
}

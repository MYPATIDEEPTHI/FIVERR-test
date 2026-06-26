import type { DashboardUserRow } from "./dashboard-user-types";

function defaultUidForEmail(email: string): string {
  return `default:${email.trim().toLowerCase()}`;
}

export function isDefaultDashboardUserId(firebaseUid: string): boolean {
  return firebaseUid.startsWith("default:");
}

/** Default fallback rows are disabled. */
export function getDefaultDashboardUserRows(): DashboardUserRow[] {
  return [];
}

export function mergeDefaultUsersWithFirestoreRows(
  firestoreRows: DashboardUserRow[]
): DashboardUserRow[] {
  return firestoreRows
    .map((row) => ({ ...row, isDefault: false }))
    .sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

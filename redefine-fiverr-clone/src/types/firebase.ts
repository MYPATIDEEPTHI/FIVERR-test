export type OnboardingProfileStatus = "UNDER_REVIEW" | "APPROVED" | "REJECTED";

export type UserRole = "USER" | "ADMIN" | "MANAGER";

export type UserAccountStatus = "active" | "inactive";

export interface FirestoreUser {
  id: string;
  uid: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: UserRole;
  role_id: string;
  role_name: string;
  tenantId: string;
  permissions: string[];
  status: UserAccountStatus;
  disabled: boolean;
  hidden?: boolean;
  created_at: string;
  updated_at: string;
}

export interface OnboardingProfileRecord {
  id: string;
  tenantId: string;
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
  updatedAt: string;
}

export interface CreateOnboardingProfileInput {
  tenantId: string;
  firebaseUid: string;
  ownerName: string;
  email: string;
  companyName: string;
  companyId: string;
  phone: string;
  description: string;
  website?: string;
}

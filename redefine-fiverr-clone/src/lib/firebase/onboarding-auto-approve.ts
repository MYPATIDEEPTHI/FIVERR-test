import type { OnboardingProfileStatus } from "./collections";

export async function applyAutoApprovalIfEligible(input: {
  tenantId: string;
  firebaseUid: string;
  email: string;
  profileId: string;
  currentStatus: OnboardingProfileStatus;
}): Promise<OnboardingProfileStatus> {
  return input.currentStatus;
}

export function initialOnboardingStatusForEmail(_email: string): OnboardingProfileStatus {
  return "UNDER_REVIEW";
}

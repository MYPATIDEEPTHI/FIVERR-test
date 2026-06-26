export interface OnboardingPayload {
  firebaseUid?: string;
  ownerName?: string;
  email?: string;
  companyName?: string;
  companyId?: string;
  phone?: string;
  description?: string;
  website?: string;
}

export interface OnboardingFormData {
  ownerName: string;
  email: string;
  password: string;
  companyName: string;
  companyId: string;
  phone: string;
  description: string;
  website: string;
}

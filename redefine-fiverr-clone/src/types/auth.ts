import type { ReactNode } from "react";
import type { User } from "@/lib/firebase/auth";

export interface AppJwtPayload {
  sub: string;
  email: string;
  role?: string;
  permissions?: string[];
  tenantId?: string;
}

export interface VerifiedFirebaseToken {
  uid: string;
  email: string;
  emailVerified: boolean;
}

export interface AuthContextValue {
  authenticated: boolean;
  user: User | null;
  role: string | null;
  permissions: string[];
  tenantId: string | null;
  loading: boolean;
}

export interface SignInPanelProps {
  onSuccess?: () => void;
  showClose?: boolean;
  onClose?: () => void;
  defaultEmail?: string;
  hideJoinLink?: boolean;
  subtitle?: string;
}

export interface PublicRouteGateProps {
  children: ReactNode;
  redirectTo?: string;
}

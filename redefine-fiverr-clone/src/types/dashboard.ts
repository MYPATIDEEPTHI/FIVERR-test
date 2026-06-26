import type { ReactNode } from "react";
import type { PortfolioProjectDetail, TalentPortfolio } from "@/types/portfolio";
import type { Talent } from "@/types/talent";
import type { FirestoreUser, OnboardingProfileStatus, UserRole } from "@/types/firebase";

export interface DashboardFeaturedProject {
  categorySlug: string;
  talentSlug: string;
  talentName: string;
  talentTitle: string;
  talentImage: string;
  project: PortfolioProjectDetail;
  href: string;
}

export interface DashboardSnapshot {
  talents: Talent[];
  featuredProject: DashboardFeaturedProject | null;
  categoryHref: string;
}

export interface DashboardUserRow {
  firebaseUid: string;
  profileId: string | null;
  ownerName: string;
  email: string;
  phone: string;
  companyName: string;
  companyId: string;
  description: string;
  website: string | null;
  profileStatus: OnboardingProfileStatus | "—";
  accountStatus: FirestoreUser["status"];
  hidden: boolean;
  disabled: boolean;
  createdAt: string;
  isDefault?: boolean;
  role?: string;
}

export type DashboardClientUserAction = "approve" | "reject" | "hide" | "remove";

export interface DashboardUserEditInput {
  currentStatus: "APPROVED" | "REJECTED" | "HIDDEN" | "REMOVED" | "UNDER_REVIEW";
  ownerName: string;
  role: UserRole;
  phone: string;
  companyName: string;
  companyId: string;
  description: string;
  website: string;
}

export interface DashboardGuardProps {
  children: ReactNode;
}

export interface DashboardPageHeaderProps {
  title: string;
  description: string;
  previewHref?: string;
  previewLabel?: string;
  onCreate?: () => void;
  createLabel?: string;
}

export interface DashboardContentProps {
  initialData: DashboardSnapshot;
}

export interface TalentFullEditorProps {
  talent: Talent;
  onCancel: () => void;
  onSaved: (talent: Talent) => void;
}

export type Tab = "profile" | "projects" | "experience" | "education" | "skills";

export type Mode = "list" | "new" | "edit";

export interface AutomotiveProjectManagerProps {
  mode?: Mode;
  initialTalentSlug?: string;
  initialProjectSlug?: string;
}

export interface ProjectCard {
  talent: Talent;
  portfolio: TalentPortfolio;
  project: PortfolioProjectDetail;
}

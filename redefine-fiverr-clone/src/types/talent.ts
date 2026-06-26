export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface Project {
  title: string;
  url?: string;
  description: string;
  longDescription?: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Certification {
  title: string;
  institution: string;
  period: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Talent {
  id: number;
  slug: string;
  name: string;
  title: string;
  expertArea: string;
  timezone: string;
  location: string;
  cityState: string;
  company?: string;
  memberSince: string;
  description: string;
  fullBio: string;
  skills: string[];
  expertiseTags: string[];
  image: string;
  available: boolean;
  moderationStatus?: "pending" | "approved" | "rejected";
  hidden?: boolean;
  categorySlugs: string[];
  subCategorySlug?: string;
  projects: Project[];
  workExperience: WorkExperience[];
  education?: Education[];
  certifications?: Certification[];
  skillsCategories?: SkillCategory[];
}

export interface CreateTalentClientInput {
  name: string;
  title: string;
  expertArea?: string;
  timezone?: string;
  location?: string;
  cityState?: string;
  company?: string;
  memberSince?: string;
  description: string;
  fullBio?: string;
  skills?: string[];
  expertiseTags?: string[];
  image: string;
  available?: boolean;
  moderationStatus?: "pending" | "approved" | "rejected";
  hidden?: boolean;
  categorySlugs?: string[];
  subCategorySlug?: string;
}

export interface CreateTalentInput {
  name: string;
  title: string;
  description: string;
  image: string;
  expertArea?: string;
  timezone?: string;
  location?: string;
  cityState?: string;
  company?: string;
  memberSince?: string;
  fullBio?: string;
  skills?: string[];
  expertiseTags?: string[];
  available?: boolean;
  moderationStatus?: "pending" | "approved" | "rejected";
  hidden?: boolean;
  categorySlugs?: string[];
  subCategorySlug?: string;
}

export interface TalentAvatarProps {
  name: string;
  image: string;
  profileHref: string;
  variant?: "default" | "card";
}

export interface TalentBioExpandableProps {
  description: string;
  className?: string;
  clampLength?: number;
  clampClassName?: string;
}

export interface TalentSkillTagsRowProps {
  skills: string[];
  profileHref: string;
  maxVisible?: number;
  className?: string;
}

export interface TalentListCardProps {
  talent: Talent;
  categorySlug: string;
}

export interface TalentProfileDetailsProps {
  talent: Talent;
  profileHref: string;
  verifiedArea: string;
  maxSkillTags?: number;
  variant?: "default" | "card";
}

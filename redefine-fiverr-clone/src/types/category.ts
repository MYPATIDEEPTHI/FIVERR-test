import type { ReactNode } from "react";
import type { HeroCarouselTalent } from "./hero";

export interface Category {
  slug: string;
  label: string;
  order: number;
  active: boolean;
}

export interface CategoryCardItem {
  slug: string;
  label: string;
  href: string;
  image?: string;
}

export interface SubCategoryOption {
  slug: string;
  label: string;
  categorySlug: string; // parent category slug
  order: number;
  active: boolean;
  image?: string;
}

export interface CategoryHeroCopyConfig {
  eyebrow: string;
  titleLine1Suffix: string;
  titleLine2?: string;
  titleLine2Strong?: boolean;
  description: string;
  hireCta: string;
  ratingRole: string;
  reviewCount: string;
}

export interface CategorySectionLink {
  label: string;
  href: string;
}

export interface CategoryTalentListProps {
  categorySlug: string;
  subCategorySlug?: string;
}

export type HeroCardStackSize = "lg" | "md" | "sm";

export interface StackLayer {
  size: HeroCardStackSize;
  right: number;
  bottom: number;
  zIndex: number;
  opacity: number;
}

export interface HeroTalentCardProps {
  talent: HeroCarouselTalent;
  categorySlug: string;
  profileHref?: string;
  stackSize?: HeroCardStackSize;
}

export interface CategoryHeroTalentCarouselProps {
  categorySlug: string;
}

export interface CategoryHeroCopyProps {
  config: CategoryHeroCopyConfig;
}

export interface CategoryHeroSectionProps {
  config: CategoryHeroCopyConfig;
  carousel?: ReactNode;
  className?: string;
}

export type CategoryAudience = "talent" | "consulting";

export interface CategoryPageNavProps {
  categoryLabel: string;
  hideCategoryLabel?: boolean;
  forceWhiteHeader?: boolean;
  activeAudience?: CategoryAudience;
  talentHref?: string;
  consultingHref?: string;
  sectionLinks?: CategorySectionLink[];
}

export type PackageType = "basic" | "standard" | "premium";

export interface Package {
  name: string;
  title: string;
  description: string;
  price: string;
  deliveryTime: string;
}

export interface ServiceTagsProps {
  title: string;
  items: string[];
}

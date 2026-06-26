export type Timestamp = string;

export type PlatformType =
  | "ios"
  | "android"
  | "web"
  | "windows"
  | "mac"
  | "api"
  | "chrome-extension";

export type ListingStatus = "draft" | "pending" | "approved" | "rejected" | "archived";

export type BadgeType =
  | "golden-kitty"
  | "daily-rank"
  | "weekly-rank"
  | "monthly-rank"
  | "featured"
  | "verified";

export type TagType = "category" | "feature" | "platform" | "industry";

export type GeneratedBy = "ai" | "admin";

export type PromotedPlacement = "top-category" | "comments" | "sidebar";

export type PricingModel = "free" | "freemium" | "paid" | "custom" | "contact-sales";

export type TeamRole = "maker" | "hunter" | "admin" | "contributor";

export type ReviewStatus = "published" | "pending" | "rejected";

export type SortBy =
  | "top-reviewed"
  | "highest-rated"
  | "newest"
  | "most-popular"
  | "featured";

export interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrent?: boolean;
}

export interface UserReference {
  id: string;
  name: string;
  avatar?: string | null;
  email?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  parentCategoryId?: string | null;
  parentCategoryName?: string | null;
  coverImages: string[];
  icon?: string | null;
  totalListings: number;
  totalReviews: number;
  lastUpdatedAt: Timestamp;
  relatedCategoryIds: string[];
  relatedCategories?: RelatedCategory[];
  seoTitle?: string;
  seoDescription?: string;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface RelatedCategory {
  id: string;
  name: string;
  slug: string;
  href: string;
}

export interface CategoryHeaderData {
  title: string;
  description: string;
  lastUpdatedAt: Timestamp;
  totalReviews: number;
  totalListings: number;
  coverImages: string[];
}

export interface ListingBadge {
  id: string;
  type: BadgeType;
  label: string;
  imageUrl?: string;
  rank?: number | null;
  period?: "day" | "week" | "month" | null;
}

export interface UsedByCompany {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface UsedByData {
  count: number;
  companies: UsedByCompany[];
}

export interface Listing {
  id: string;
  categoryId: string;
  categorySlug: string;
  subcategoryId: string;
  subcategorySlug: string;
  name: string;
  slug: string;
  logo: string;
  coverImage?: string | null;
  logos?: string[];
  tagline: string;
  shortDescription?: string;
  longDescription?: string;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
  ratingAverage: number;
  reviewCount: number;
  categoryTags: string[];
  featureTags: string[];
  platformTags?: PlatformType[];
  badges?: ListingBadge[];
  usedBy?: UsedByData | null;
  status: ListingStatus;
  isFeatured: boolean;
  isVerified: boolean;
  pricingModel?: PricingModel;
  startingPrice?: number;
  currency?: string;
  freeTrialAvailable?: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: UserReference;
  updatedBy?: UserReference;
}

export interface Review {
  id: string;
  listingId: string;
  userId: string;
  rating: number;
  title?: string;
  comment: string;
  pros?: string[];
  cons?: string[];
  status: ReviewStatus;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  user: UserReference;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  type: TagType;
}

export interface RelatedCategorySection {
  categoryId: string;
  title: string;
  items: RelatedCategory[];
}

export interface RecentLaunch {
  id: string;
  listingId: string;
  name: string;
  logo: string;
  tagline: string;
  launchedAt: Timestamp;
  timeAgo: string;
  categoryId: string;
  subcategoryId: string;
}

export interface ForumDiscussion {
  id: string;
  categoryId?: string;
  subcategoryId?: string;
  user: UserReference;
  title: string;
  excerpt: string;
  commentCount: number;
  viewCount: number;
  isVerifiedUser: boolean;
  createdAt: Timestamp;
}

export interface CategorySummary {
  id: string;
  categoryId: string;
  subcategoryId?: string;
  content: string;
  generatedBy: GeneratedBy;
  generatedAt: Timestamp;
  updatedAt?: Timestamp;
  isPublished: boolean;
}

export interface PromotedListing {
  id: string;
  listingId: string;
  name: string;
  logo: string;
  tagline: string;
  categoryTags: string[];
  ctaLabel: string;
  ctaUrl: string;
  placement: PromotedPlacement;
  startsAt?: Timestamp;
  endsAt?: Timestamp;
  isActive: boolean;
}

export interface LaunchTeamMember {
  userId: string;
  name: string;
  avatar: string;
  role: TeamRole;
  bio?: string;
  isVerified?: boolean;
}

export interface LaunchTeam {
  id: string;
  listingId?: string;
  categoryId?: string;
  members: LaunchTeamMember[];
}

export interface Comment {
  id: string;
  categoryId?: string;
  listingId?: string;
  discussionId?: string;
  parentCommentId?: string | null;
  user: UserReference;
  content: string;
  upvoteCount: number;
  reportCount: number;
  shareCount?: number;
  isPinned: boolean;
  isEdited: boolean;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
}

export interface PaginationResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ListingFilters {
  categoryId?: string;
  subcategoryId?: string;
  sortBy: SortBy;
  platform?: PlatformType[];
  tags?: string[];
  minRating?: number;
  verifiedOnly?: boolean;
  featuredOnly?: boolean;
}

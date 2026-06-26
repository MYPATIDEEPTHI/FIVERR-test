export const ROUTES = {
  home: "/",
  signIn: "/sign-in",
  onboardingApply: "/onboarding/apply",
  onboardingPendingReview: "/onboarding/pending-review",
  dashboard: "/dashboard",
  dashboardDigitalMarketing: "/dashboard/services",
  dashboardAutomotive: "/dashboard/consulting-services",
  dashboardSettings: "/dashboard/settings",
  dashboardCategories: "/dashboard/categories",
  dashboardUsers: "/dashboard/users",
  dashboardListings: "/dashboard/listings",
  dashboardListingsNew: "/dashboard/listings/new",
  dashboardListingsEdit: "/dashboard/listings",
  digitalMarketing: "/categories/digital-marketing",
} as const;

/** Portfolio project detail URL (shareable route). `coverIndex` selects a cover variant (0-based). */
export function getProjectHref(
  categorySlug: string,
  talentSlug: string,
  projectSlug: string,
  options?: { coverIndex?: number }
): string {
  const base = `/categories/${categorySlug}/${talentSlug}/projects/${projectSlug}`;
  if (options?.coverIndex != null && options.coverIndex >= 0) {
    return `${base}?cover=${options.coverIndex}`;
  }
  return base;
}

export function getDashboardTalentEditHref(talentSlug: string): string {
  return `/dashboard/services/${talentSlug}/edit`;
}

export const FEATURED_DASHBOARD_PROJECT = {
  categorySlug: "digital-marketing",
  talentSlug: "lee-shea",
  projectSlug: "automotive",
} as const;

export function getFeaturedProjectHref(): string {
  const { categorySlug, talentSlug, projectSlug } = FEATURED_DASHBOARD_PROJECT;
  return getProjectHref(categorySlug, talentSlug, projectSlug);
}

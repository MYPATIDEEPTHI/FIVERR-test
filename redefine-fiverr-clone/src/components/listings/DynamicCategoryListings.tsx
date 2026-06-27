"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider"; // used for authLoading only
import CategoryDetailPage from "./CategoryDetailPage";
import type {
  BreadcrumbItem,
  CategoryHeaderData,
  Listing,
  RecentLaunch,
  ForumDiscussion,
  RelatedCategory,
  CategorySummary,
  PromotedListing,
} from "@/types";

interface DynamicCategoryListingsProps {
  categorySlug: string;
  categoryLabel?: string;
}

function formatSlugAsLabel(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const DynamicCategoryListings: React.FC<DynamicCategoryListingsProps> = ({
  categorySlug,
  categoryLabel,
}) => {
  const searchParams = useSearchParams();
  const subCategorySlug = searchParams.get("subCategory") || "";

  const [listings, setListings] = useState<Listing[]>([]);
  const [recentLaunches, setRecentLaunches] = useState<RecentLaunch[]>([]);
  const [forumDiscussions, setForumDiscussions] = useState<ForumDiscussion[]>([]);
  const [subCategories, setSubCategories] = useState<{ id: string; name: string; slug: string; href: string }[]>([]);
  const [categorySummary, setCategorySummary] = useState<CategorySummary | null>(null);
  const [promotedListing, setPromotedListing] = useState<PromotedListing | null>(null);
  const [loading, setLoading] = useState(true);

  const { loading: authLoading } = useAuth();

  const label = categoryLabel || formatSlugAsLabel(categorySlug);
  const subLabel = subCategorySlug ? formatSlugAsLabel(subCategorySlug) : "";
  const displayTitle = subLabel ? `${label} — ${subLabel}` : label;

  useEffect(() => {
    // Wait for auth context to initialize before fetching, but do NOT gate on
    // `authenticated` — this is a public page and the listings GET endpoint is open.
    if (authLoading) return;

    let cancelled = false;

    const fetchPublic = async (url: string) => {
      const response = await fetch(url, { method: "GET", cache: "no-store" });
      if (!response.ok) throw new Error(`Request failed (${response.status}): ${url}`);
      return response.json();
    };

    const load = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (categorySlug) params.set("categoryId", categorySlug);
        if (subCategorySlug) params.set("subcategoryId", subCategorySlug);

        console.log("[DynamicCategoryListings] fetching listings with params:", params.toString());

        const [
          listingsData,
          launchesData,
          discussionsData,
          subCategoriesData,
          summaryData,
          promotedData,
        ] = await Promise.all([
          fetchPublic(`/api/dashboard/listings?${params.toString()}`),
          fetchPublic(`/api/dashboard/recent-launches?categoryId=${encodeURIComponent(categorySlug)}`),
          fetchPublic(`/api/dashboard/forum-discussions?categoryId=${encodeURIComponent(categorySlug)}`),
          fetchPublic(`/api/dashboard/sub-categories?categorySlug=${encodeURIComponent(categorySlug)}`),
          fetchPublic(`/api/dashboard/category-summaries?categoryId=${encodeURIComponent(categorySlug)}`),
          fetchPublic(`/api/dashboard/promoted-listings?placement=top-category&categoryId=${encodeURIComponent(categorySlug)}`),
        ]);

        if (cancelled) return;

        const fetchedListings = (listingsData as { listings: Listing[] }).listings ?? [];
        console.log("[DynamicCategoryListings] listings received:", fetchedListings.length, fetchedListings.map((l) => ({ name: l.name, categoryId: l.categoryId, subcategoryId: l.subcategoryId, subcategorySlug: l.subcategorySlug })));

        setListings(fetchedListings);
        setRecentLaunches((launchesData as { recentLaunches: RecentLaunch[] }).recentLaunches ?? []);
        setForumDiscussions((discussionsData as { forumDiscussions: ForumDiscussion[] }).forumDiscussions ?? []);
        setSubCategories(
          ((subCategoriesData as { subCategories: { slug: string; label: string }[] }).subCategories ?? []).map((c) => ({
            id: c.slug,
            name: c.label,
            slug: c.slug,
            href: `/categories/${categorySlug}?subCategory=${c.slug}`,
          }))
        );
        setCategorySummary((summaryData as { summary?: CategorySummary | null }).summary ?? null);
        setPromotedListing((promotedData as { promotedListings?: PromotedListing[] }).promotedListings?.[0] ?? null);
      } catch (error) {
        console.error("[DynamicCategoryListings] fetch failed:", error);
        if (!cancelled) {
          setListings([]);
          setRecentLaunches([]);
          setForumDiscussions([]);
          setSubCategories([]);
          setCategorySummary(null);
          setPromotedListing(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [categorySlug, subCategorySlug, authLoading]);

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label, href: `/categories/${categorySlug}/sub-categories` },
    ...(subLabel ? [{ label: subLabel, href: `#`, isCurrent: true as const }] : []),
  ];

  const totalReviews = listings.reduce((sum, l) => sum + l.reviewCount, 0);

  const header: CategoryHeaderData = {
    title: displayTitle,
    description: `Explore top ${displayTitle.toLowerCase()} tools reviewed and ranked by our community.`,
    lastUpdatedAt: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    totalReviews,
    totalListings: listings.length,
    coverImages: listings.slice(0, 3).map((l) => l.logo),
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-[1400px] px-3 pb-8 flex items-center justify-center py-8">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-8 w-8 text-[#ff6154]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <CategoryDetailPage
      breadcrumbs={breadcrumbs}
      header={header}
      relatedCategories={subCategories}
      listings={listings}
      recentLaunches={recentLaunches}
      forumDiscussions={forumDiscussions}
      categorySummary={categorySummary}
      promotedListing={promotedListing}
      year={new Date().getFullYear()}
    />
  );
};

export default DynamicCategoryListings;

"use client";

import React, { useState } from "react";
import type {
  BreadcrumbItem,
  CategoryHeaderData,
  Listing,
  RecentLaunch,
  ForumDiscussion,
  RelatedCategory,
  CategorySummary,
  PromotedListing,
  LaunchTeam,
  Comment,
  ListingFilters,
} from "@/types";
import CategoryBreadcrumb from "./CategoryBreadcrumb";
import CategoryHeader from "./CategoryHeader";
import CategoryFilters from "./CategoryFilters";
import ListingCard from "./ListingCard";
import ListingSidebar from "./ListingSidebar";

interface CategoryDetailPageProps {
  breadcrumbs: BreadcrumbItem[];
  header: CategoryHeaderData;
  relatedCategories: RelatedCategory[];
  listings: Listing[];
  recentLaunches: RecentLaunch[];
  forumDiscussions: ForumDiscussion[];
  categorySummary?: CategorySummary | null;
  promotedListing?: PromotedListing | null;
  launchTeam?: LaunchTeam | null;
  comments?: Comment[];
  year?: number;
  children?: React.ReactNode;
}

function PromotedLogo({ name, logo }: { name: string; logo: string }) {
  const [error, setError] = useState(false);
  if (error || !logo) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-gray-200 bg-gray-100 text-sm font-bold text-gray-500">
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }
  return (
    <img
      className="h-12 w-12 shrink-0 rounded-lg object-cover"
      src={logo}
      alt={name}
      onError={() => setError(true)}
    />
  );
}

function CoverImage({ src, index }: { src: string; index: number }) {
  const [error, setError] = useState(false);
  const commonStyle = {
    transform: "rotate(12deg)",
    boxShadow: "0 4px 12px rgba(0,0,0,.12)",
  };

  if (error || !src) {
    return (
      <div
        className="flex h-[84px] w-[84px] items-center justify-center rounded-[14px] border-2 border-gray-200 bg-gray-100 text-sm font-bold text-gray-400"
        style={commonStyle}
      >
        {String.fromCharCode(65 + index)}
      </div>
    );
  }

  return (
    <img
      src={src}
      className="h-[84px] w-[84px] rounded-[14px] bg-white object-cover"
      alt="cover"
      onError={() => setError(true)}
      style={commonStyle}
    />
  );
}

const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  breadcrumbs,
  header,
  relatedCategories,
  listings,
  recentLaunches,
  forumDiscussions,
  categorySummary,
  promotedListing,
  year,
  children,
}) => {
  const [filters, setFilters] = useState<ListingFilters>({ sortBy: "top-reviewed" });

  return (
    <div className="mx-auto max-w-[1400px] bg-transparent px-3 pb-8">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="min-w-0">
          <CategoryBreadcrumb items={breadcrumbs} />
          <CategoryHeader data={header} year={year} />

          <div className="mt-5">
            <div className="mb-2.5 flex items-center gap-2">
              <span className="text-[15px] font-semibold text-gray-700">
                Explore related categories
              </span>
              <span className="text-xs text-gray-300">•</span>
              <a href="#" className="text-sm font-medium text-gray-500">
                See all
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedCategories.slice(0, 5).map((c) => (
                <a
                  key={c.id}
                  href={c.href}
                  className="cursor-pointer rounded-full bg-gray-50 px-3 py-1.5 text-[13px] font-semibold text-gray-500 transition-colors hover:bg-[#ff6154] hover:text-white"
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 min-w-0">
            {promotedListing && (
              <div className="mb-4 flex cursor-pointer items-center gap-3 rounded-lg bg-gray-50 px-3.5 py-2.5">
                <PromotedLogo name={promotedListing.name} logo={promotedListing.logo} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900">
                    {promotedListing.name} <span className="text-gray-400 opacity-50">—</span>{" "}
                    <span className="text-[13px] font-normal text-gray-400">
                      {promotedListing.tagline}
                    </span>
                  </div>
                  <div className="mt-[3px] flex items-center gap-1.5">
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-400">
                      Promoted
                    </span>
                    {promotedListing.categoryTags.map((t, i) => (
                      <React.Fragment key={t}>
                        {i > 0 && <span className="text-gray-300">•</span>}
                        <span className="text-[11px] text-gray-400">{t}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <CategoryFilters filters={filters} onChange={setFilters} />

            {categorySummary && (
              <div className="mb-4 flex items-start gap-2.5 rounded-lg bg-gray-50 px-3.5 py-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] border-2 border-gray-200 bg-white">
                  <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                    <path
                      stroke="#7A5AF8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="m7.583 15.167.915 1.83c.31.62.465.93.672 1.198a3.5 3.5 0 0 0 .635.635c.268.207.578.362 1.198.672l1.83.915-1.83.915c-.62.31-.93.465-1.198.671a3.5 3.5 0 0 0-.635.636c-.207.268-.362.578-.672 1.197l-.915 1.83-.915-1.83c-.31-.62-.465-.929-.672-1.197a3.5 3.5 0 0 0-.635-.636c-.268-.206-.578-.361-1.198-.671l-1.83-.915 1.83-.916c.62-.31.93-.464 1.198-.671a3.5 3.5 0 0 0 .635-.635c.207-.269.362-.578.672-1.198zM17.5 2.333l1.375 3.576c.329.855.493 1.283.75 1.642.226.32.504.598.823.825.36.255.788.42 1.643.749l3.575 1.375-3.575 1.375c-.855.33-1.283.494-1.643.75a3.5 3.5 0 0 0-.824.824c-.256.36-.42.787-.75 1.643L17.5 18.667l-1.375-3.576c-.33-.855-.494-1.283-.75-1.642a3.5 3.5 0 0 0-.824-.825c-.36-.255-.787-.42-1.643-.749L9.333 10.5l3.575-1.375c.856-.33 1.283-.494 1.643-.75a3.5 3.5 0 0 0 .824-.824c.256-.36.42-.787.75-1.642z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-[13px] leading-relaxed text-gray-700">
                    {categorySummary.content}
                  </div>
                  <div className="mt-1.5 text-xs text-violet-500">Summarized with AI</div>
                </div>
              </div>
            )}

            <div>
              {listings.length === 0 ? (
                <div className="mb-4 mt-4 rounded-xl border border-gray-200 bg-white p-8 text-center">
                  <h2 className="text-lg font-semibold text-gray-900">No listings yet</h2>
                  <p className="mt-2 text-sm text-gray-500">
                    No listings found. Check back soon or explore related categories.
                  </p>
                </div>
              ) : (
                listings.map((listing, idx) => (
                  <React.Fragment key={listing.id}>
                    <ListingCard listing={listing} />
                    {idx < listings.length - 1 && <div className="my-[2px] h-px bg-[#f3f4f6]" />}
                  </React.Fragment>
                ))
              )}
            </div>

            {listings.length > 0 && (
              <div className="mt-4 flex w-full items-center justify-between">
                <span className="text-sm text-gray-500">
                  Showing 1–{listings.length} of {listings.length} products
                </span>
                <div className="flex items-center justify-center gap-1 text-sm text-gray-700">
                  <button disabled className="flex cursor-not-allowed items-center gap-1 rounded-md border-none bg-transparent p-2 font-semibold text-gray-400 opacity-50">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 17-5-5 5-5m-7 10-5-5 5-5" /></svg>
                    <span className="sr-only">First</span>
                  </button>
                  <button disabled className="flex cursor-not-allowed items-center gap-1 rounded-md border-none bg-transparent p-2 font-semibold text-gray-400 opacity-50">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                    <span className="sr-only">Previous</span>
                  </button>
                  <a href="#" className="grid h-10 w-10 place-items-center rounded-md border border-[#e1e9f4] bg-gray-100 font-semibold text-gray-700 no-underline">1</a>
                  <a href="#" className="grid h-10 w-10 place-items-center rounded-md font-semibold text-gray-700 no-underline">2</a>
                  <a href="#" className="grid h-10 w-10 place-items-center rounded-md font-semibold text-gray-700 no-underline">3</a>
                  <div className="grid h-10 w-10 place-items-center font-semibold">•••</div>
                  <a href="#" className="cursor-pointer no-underline">
                    <div className="flex items-center gap-1 rounded-md p-2 font-semibold text-gray-900">
                      <span className="sr-only">Next</span>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="scale-x-[-1]"><path d="m15 18-6-6 6-6" /></svg>
                    </div>
                  </a>
                  <a href="#" className="cursor-pointer no-underline">
                    <div className="flex items-center gap-1 rounded-md p-2 font-semibold text-gray-900">
                      <span className="sr-only">Last</span>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="scale-x-[-1]"><path d="m18 17-5-5 5-5m-7 10-5-5 5-5" /></svg>
                    </div>
                  </a>
                </div>
              </div>
            )}
            {children}
          </div>
        </main>

        <aside className="min-w-0 pt-14">
          {header.coverImages.length > 0 && (
            <div className="mb-12 flex min-h-[92px] max-w-full items-center">
              <div className="flex max-w-full flex-wrap items-center gap-4">
                {header.coverImages.slice(0, 3).map((src, i) => (
                  <CoverImage key={i} src={src} index={i} />
                ))}
              </div>
            </div>
          )}
          <ListingSidebar
            recentLaunches={recentLaunches}
            forumDiscussions={forumDiscussions}
            relatedCategories={relatedCategories}
            currentCategoryName={header.title}
          />
        </aside>
      </div>
    </div>
  );
};

export default CategoryDetailPage;

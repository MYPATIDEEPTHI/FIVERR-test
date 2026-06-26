"use client";

import React, { use } from "react";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import CategoryTalentList from "@/components/talent/CategoryTalentList";
import FiverrHero from "@/components/home/FiverrHero";
import DynamicCategoryListings from "@/components/listings/DynamicCategoryListings";

export default function DynamicCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ categorySlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = use(params);
  const categorySlug = resolvedParams.categorySlug;
  const resolvedSearchParams = searchParams ? use(searchParams) : undefined;
  const subCategoryParam = resolvedSearchParams?.subCategory;
  const subCategorySlug = Array.isArray(subCategoryParam) ? subCategoryParam[0] : subCategoryParam;
  const LANDING_WIDTH = "mx-auto w-full max-w-[1400px] px-6";

  return (
    <div className="min-h-screen w-full bg-white">
      <FiverrHero />

      <div id="our-talent" className={`${LANDING_WIDTH} scroll-mt-52 mt-8 bg-white pb-8`}>
        <span id="top3" className="sr-only" aria-hidden />
        {subCategorySlug ? (
          <DynamicCategoryListings categorySlug={categorySlug} />
        ) : (
          <>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Hire Freelance Experts in the{" "}
              <span className="text-[#888]">UTC-08:00 America/Los Angeles Time Zone</span>
            </p>

            <div className="grid gap-8 lg:grid-cols-3">
              <CategoryTalentList categorySlug={categorySlug} subCategorySlug={subCategorySlug} />

              <div className="space-y-6">
                <div className="rounded-lg border border-gray-100 bg-gray-200 p-8">
                  <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">The RealEstate Club Advantage</p>
                  <h3 className="mb-4 text-2xl font-bold leading-snug text-gray-900">
                    98% of RealEstate Club clients choose to hire our talent after a risk-free trial.
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-gray-600">
                    RealEstate Club&apos;s screening and matching process ensures exceptional talent are matched to your precise
                    needs.
                  </p>
                  <Button className="w-full bg-[#10b981] py-6 text-base font-semibold text-white hover:bg-[#059669]">
                    Start Hiring
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

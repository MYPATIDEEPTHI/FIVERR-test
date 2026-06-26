"use client";

import React from "react";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import CategoryTalentList from "@/components/talent/CategoryTalentList";
import CategoryHeroSection from "@/components/category/CategoryHeroSection";
import CategoryHeroTalentCarousel from "@/components/category/CategoryHeroTalentCarousel";
import CategoryPageNav from "@/components/category/CategoryPageNav";
import { getCategoryHeroCopy } from "@/lib/category-hero-copy";
import { CATEGORY_HERO_WRAPPER } from "@/lib/category-page-layout";

export default function DigitalMarketing() {
  const LANDING_WIDTH = "mx-auto w-full max-w-[1400px] px-6";

  return (
    <div className="min-h-screen w-full bg-white">
      <CategoryPageNav
        categoryLabel=""
        hideCategoryLabel
        forceWhiteHeader
      />

      {/* Hero — Toptal gradient-blue-darker, overlaps nav via -mt-[110px] */}
      <div id="how-to-hire" className={`relative scroll-mt-52 text-white ${CATEGORY_HERO_WRAPPER}`}>
        <CategoryHeroSection
          config={getCategoryHeroCopy("digital-marketing")}
          carousel={<CategoryHeroTalentCarousel categorySlug="digital-marketing" />}
        />
      </div>

      {/* Main Content Area */}
      <div id="our-talent" className={`${LANDING_WIDTH} scroll-mt-52 mt-8 bg-white pb-8 pt-4`}>
        <span id="top3" className="sr-only" aria-hidden />
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
          Hire Freelance Digital Product Managers in the{" "}
          <span className="text-[#888]">UTC-08:00 America/Los Angeles Time Zone</span>
        </p>

        <div className="grid gap-8 lg:grid-cols-3">
          <CategoryTalentList categorySlug="digital-marketing" />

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

            <div
              id="hiring-guide"
              className="scroll-mt-48 rounded-lg border border-gray-100 bg-white p-8 shadow-sm"
            >
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">A Hiring Guide</p>
              <h3 className="mb-4 cursor-pointer text-xl font-bold leading-snug text-[#2050DF] hover:underline">
                Guide to Hiring a Great Digital Product Manager
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-gray-600">
                Digital product managers are strategic, adaptable leaders who steer digital products from concept to launch
                and beyond. They bring together teams from business, engineering, design, and marketing and guide decisions
                that deliver lasting customer value and meaningful strategic outcomes.
              </p>
              <Button className="w-full border border-gray-300 bg-white text-gray-700 shadow-none hover:bg-gray-50">
                Read Hiring Guide
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section id="faqs" className="scroll-mt-48 border-t border-gray-200 bg-white py-12">
        <div className={`${LANDING_WIDTH}`}>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">FAQs</h2>
          <div className="space-y-4 text-sm text-gray-600">
            <p>
              <strong className="text-gray-900">How fast can I hire?</strong> Most clients match with talent
              within 48 hours and start a risk-free trial shortly after.
            </p>
            <p>
              <strong className="text-gray-900">What if I am not satisfied?</strong> You pay only when you are
              satisfied with the trial period outcome.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

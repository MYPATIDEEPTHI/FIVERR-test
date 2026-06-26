"use client";

import React, { useState } from 'react';
import PublicRouteGate from "@/components/auth/PublicRouteGate";

// Common Components
import Footer from "@/components/common/Footer";

// Home Components
import FiverrCategories from "@/components/home/FiverrCategories";
import FiverrPopularServices from "@/components/home/FiverrPopularServices";
import FiverrSuccess from "@/components/home/FiverrSuccess";
import FiverrTrustedServices from "@/components/home/FiverrTrustedServices";
import FiverrLogoMaker from "@/components/home/FiverrLogoMaker";
import FiverrBanners from "@/components/home/FiverrBanners";
import MadeOnFiverr from "@/components/home/MadeOnFiverr";
import FiverrGuides from "@/components/home/FiverrGuides";
import FiverrHero from "@/components/home/FiverrHero";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <PublicRouteGate>
      <div className="flex min-h-screen flex-col font-sans">
        <FiverrHero onCategorySelect={handleCategorySelect} />
        <div className="flex flex-col gap-0">
          <FiverrCategories onCategorySelect={handleCategorySelect} />
          <FiverrPopularServices selectedCategory={selectedCategory} />
          <FiverrBanners />
          <FiverrSuccess />
          <FiverrTrustedServices />
          <FiverrLogoMaker />
          <MadeOnFiverr />
          <FiverrGuides />
        </div>
        <Footer />
      </div>
    </PublicRouteGate>
  );
}

"use client";

import React from "react";
import { useTalents } from "@/lib/hooks/useTalents";
import TalentListCard from "./TalentListCard";
import type { CategoryTalentListProps } from "@/types";

const CategoryTalentList: React.FC<CategoryTalentListProps> = ({ categorySlug, subCategorySlug }) => {
  const { talents, loading, error } = useTalents(categorySlug, subCategorySlug);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 lg:col-span-2">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-12 w-12 text-[#ff6154]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 lg:col-span-2">
        {error}
      </div>
    );
  }

  if (talents.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center lg:col-span-2">
        <p className="text-sm font-medium text-gray-600">No talents found for this selection.</p>
        <p className="mt-1 text-xs text-gray-400">Try choosing a different sub-category.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:col-span-2">
      {talents.map((talent) => (
        <TalentListCard key={talent.id} talent={talent} categorySlug={categorySlug} />
      ))}
    </div>
  );
};

export default CategoryTalentList;

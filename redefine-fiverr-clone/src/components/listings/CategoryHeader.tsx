"use client";

import React from "react";
import type { CategoryHeaderData } from "@/types";

interface CategoryHeaderProps {
  data: CategoryHeaderData;
  year?: number;
}

const CategoryHeader: React.FC<CategoryHeaderProps> = ({
  data,
  year = new Date().getFullYear(),
}) => {
  return (
    <div className="mt-6 flex min-w-0 flex-col gap-4">
      <h1 className="text-[26px] font-semibold leading-tight text-gray-900">
        {data.title} Reviewed & Ranked for {year}
      </h1>
      <div className="rounded-lg bg-gray-50 px-4 py-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <div className="text-[11px] font-medium text-gray-400">Last updated</div>
            <div className="mt-0.5 text-[13px] font-semibold text-gray-500">
              {data.lastUpdatedAt}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-gray-400">Based on</div>
            <div className="mt-0.5 text-[13px] font-semibold text-gray-500">
              {data.totalReviews} reviews
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-gray-400">Products considered</div>
            <div className="mt-0.5 text-[13px] font-semibold text-gray-500">
              {data.totalListings}
            </div>
          </div>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-gray-400">{data.description}</p>
    </div>
  );
};

export default CategoryHeader;

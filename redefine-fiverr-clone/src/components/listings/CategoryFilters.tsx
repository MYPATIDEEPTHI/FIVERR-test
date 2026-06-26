"use client";

import React from "react";
import type { ListingFilters, SortBy } from "@/types";

interface CategoryFiltersProps {
  filters: ListingFilters;
  onChange: (filters: ListingFilters) => void;
}

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: "top-reviewed", label: "Top reviewed" },
  { value: "highest-rated", label: "Highest rated" },
  { value: "newest", label: "Newest" },
  { value: "most-popular", label: "Most popular" },
  { value: "featured", label: "Featured" },
];

const CategoryFilters: React.FC<CategoryFiltersProps> = ({ filters, onChange }) => {
  return (
    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
      <span className="text-sm font-semibold text-gray-700">Top reviewed</span>
      <div className="flex items-center gap-1 flex-wrap">
        <button className="text-[13px] text-gray-500 py-1.5 px-3 rounded-full border-none bg-transparent cursor-pointer flex items-center gap-1.5 hover:bg-gray-50">
          <i className="ti ti-adjustments-horizontal" aria-hidden="true" /> Filter
        </button>
        <select
          value={filters.sortBy}
          onChange={(e) => onChange({ ...filters, sortBy: e.target.value as SortBy })}
          className="text-[13px] text-gray-500 py-1.5 px-3 rounded-full border border-gray-200 bg-transparent cursor-pointer"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CategoryFilters;

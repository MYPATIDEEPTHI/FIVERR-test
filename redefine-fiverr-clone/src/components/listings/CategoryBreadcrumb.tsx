"use client";

import React from "react";
import Link from "next/link";
import type { BreadcrumbItem } from "@/types";

interface CategoryBreadcrumbProps {
  items: BreadcrumbItem[];
}

const CategoryBreadcrumb: React.FC<CategoryBreadcrumbProps> = ({ items }) => {
  return (
    <ol className="flex list-none flex-row flex-wrap gap-2 mt-12">
      {items.map((item, idx) => (
        <li key={item.label} className="flex flex-row items-center gap-2">
          {idx > 0 && (
            <svg xmlns="http://www.w3.org/2000/svg" width="7" height="11" viewBox="0 0 7 11" className="mt-0.5 fill-gray-300">
              <path
                fillRule="evenodd"
                d="M6.744 5.502a1 1 0 0 1-.292.703l-4.247 4.247a1.003 1.003 0 0 1-1.412-.002.996.996 0 0 1-.003-1.412L4.33 5.5.79 1.962A1.004 1.004 0 0 1 .794.55a.995.995 0 0 1 1.41-.002l4.248 4.247c.192.192.29.447.29.702z"
              />
            </svg>
          )}
          {item.isCurrent ? (
            <span className="text-sm text-gray-700">{item.label}</span>
          ) : (
            <Link href={item.href} className="text-sm opacity-70 text-gray-700 no-underline">
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
};

export default CategoryBreadcrumb;

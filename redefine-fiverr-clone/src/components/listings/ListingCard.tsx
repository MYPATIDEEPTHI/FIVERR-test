"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Listing } from "@/types";

function renderStars(rating: number): string {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4 && rating - full < 0.9;
  const empty = 5 - full - (half ? 1 : 0);
  let stars = "";
  for (let i = 0; i < full; i++) stars += "★";
  if (half) stars += "½";
  for (let i = 0; i < empty; i++) stars += "☆";
  return stars;
}

interface ListingCardProps {
  listing: Listing;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const [logoError, setLogoError] = useState(false);
  const [badgeErrors, setBadgeErrors] = useState<Record<number, boolean>>({});
  return (
    <Link href={`/listings/${listing.slug}`} className="block no-underline">
      <div className="grid grid-cols-[48px_1fr_auto] gap-x-[14px] py-[14px] px-2 rounded-xl items-start transition-colors hover:bg-[#f9fafb]">
      {logoError || !listing.logo ? (
        <div className="w-12 h-12 rounded-[10px] border-2 border-[#e5e7eb] bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500 shrink-0">
          {listing.name.charAt(0).toUpperCase()}
        </div>
      ) : (
        <img
          className="w-12 h-12 rounded-[10px] border-2 border-[#e5e7eb] object-cover shrink-0"
          src={listing.logo}
          alt={listing.name}
          loading="lazy"
          onError={() => setLogoError(true)}
        />
      )}
      <div className="flex flex-col gap-[3px]">
        <div className="text-[15px] font-semibold text-[#111827]">{listing.name}</div>
        <div className="text-[13px] text-[#6b7280]">{listing.tagline}</div>
        <div className="flex items-center gap-[6px] mt-[2px] flex-wrap">
          <span className="text-[#f5a623] text-[13px]">{renderStars(listing.ratingAverage)}</span>
          <span className="text-[13px] text-[#6b7280]">
            <strong>{listing.ratingAverage.toFixed(1)}</strong>
          </span>
          <span className="text-xs text-[#3b82f6]">({listing.reviewCount} reviews)</span>
        </div>
        {listing.categoryTags.length > 0 && (
          <div className="flex gap-[6px] mt-1 flex-wrap items-center">
            {listing.categoryTags.map((t, i) => (
              <span key={t} className="text-xs text-[#9ca3af]">
                {i > 0 && <span className="mr-[6px] text-[#d1d5db]">•</span>}
                {t}
              </span>
            ))}
          </div>
        )}
        {listing.usedBy && listing.usedBy.count > 0 && (
          <div className="flex items-center gap-[6px] flex-wrap mt-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.5v11.313a.75.75 0 0 0 .334.623l1.031.687a.75.75 0 0 0 1.144-.442L18 15M3 18.75a.75.75 0 0 0 1.233.574C9.145 15.203 14.25 15 14.25 15H18a3.75 3.75 0 0 0 0-7.5h-3.75S9.145 7.298 4.233 3.177A.75.75 0 0 0 3 3.75z" />
            </svg>
            <span className="text-[13px] font-medium text-[#374151]">Used by {listing.usedBy.count}:</span>
            {listing.usedBy.companies.map((n, i) => (
              <React.Fragment key={n.id}>
                <span className="text-[13px] text-[#374151] font-medium">{n.name}</span>
                {i < listing.usedBy!.companies.length - 1 && (
                  <span className="text-[#d1d5db] text-[11px]">•</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-[#d1d5db] text-[11px]">•</span>
            <span className="text-[13px] text-[#ff6154] font-medium cursor-pointer">View all</span>
          </div>
        )}
        {listing.featureTags.length > 0 && (
          <div className="flex gap-[6px] mt-1 flex-wrap items-center">
            {listing.featureTags.map((pl) => (
              <span key={pl} className="text-xs rounded-[20px] py-[3px] px-[10px] border border-[#d1d5db] text-[#374151] bg-[#f9fafb]">
                {pl}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex gap-[6px] items-center shrink-0">
        {listing.badges?.map((b, i) =>
          badgeErrors[i] ? null : (
            <img
              key={i}
              className="w-7 h-7.5 object-contain"
              src={b.imageUrl || `/badges/${b.type}.svg`}
              alt={b.label}
              loading="lazy"
              onError={() => setBadgeErrors((prev) => ({ ...prev, [i]: true }))}
            />
          )
        )}
      </div>
      </div>
    </Link>
  );
};

export default ListingCard;

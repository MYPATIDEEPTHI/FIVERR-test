"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { Listing, Review } from "@/types";
import FiverrHero from "@/components/home/FiverrHero";
import Footer from "@/components/common/Footer";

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

export default function ListingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState<string>("");
  const [listing, setListing] = useState<Listing | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      const resolved = await params;
      setSlug(resolved.slug);
      setLoading(true);
      try {
        const res = await fetch(`/api/dashboard/listings/${encodeURIComponent(resolved.slug)}`);
        if (res.ok) {
          const data = (await res.json()) as { listing: Listing };
          setListing(data.listing);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [params]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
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

  if (!listing) {
    return (
      <div className="mx-auto max-w-[1400px] px-6 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Listing not found</h1>
        <p className="mt-2 text-gray-500">The listing you are looking for does not exist.</p>
        <Link href="/" className="mt-4 inline-block text-blue-500 hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <FiverrHero />
      <div className="mx-auto max-w-[1400px] px-6 py-8">
      <ol className="flex list-none flex-row flex-wrap gap-2">
        <li className="flex items-center gap-2">
          <Link href="/" className="text-sm opacity-70 text-gray-700 no-underline">Home</Link>
        </li>
        <li className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="7" height="11" viewBox="0 0 7 11" className="mt-0.5 fill-gray-300">
            <path fillRule="evenodd" d="M6.744 5.502a1 1 0 0 1-.292.703l-4.247 4.247a1.003 1.003 0 0 1-1.412-.002.996.996 0 0 1-.003-1.412L4.33 5.5.79 1.962A1.004 1.004 0 0 1 .794.55a.995.995 0 0 1 1.41-.002l4.248 4.247c.192.192.29.447.29.702z" />
          </svg>
          <Link href={`/categories/${listing.categorySlug}/sub-categories`} className="text-sm opacity-70 text-gray-700 no-underline">
            {listing.categorySlug}
          </Link>
        </li>
        <li className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="7" height="11" viewBox="0 0 7 11" className="mt-0.5 fill-gray-300">
            <path fillRule="evenodd" d="M6.744 5.502a1 1 0 0 1-.292.703l-4.247 4.247a1.003 1.003 0 0 1-1.412-.002.996.996 0 0 1-.003-1.412L4.33 5.5.79 1.962A1.004 1.004 0 0 1 .794.55a.995.995 0 0 1 1.41-.002l4.248 4.247c.192.192.29.447.29.702z" />
          </svg>
          <span className="text-sm text-gray-700">{listing.name}</span>
        </li>
      </ol>

      <div className="mt-6 flex items-start gap-6 flex-wrap">
        <img
          src={listing.logo}
          alt={listing.name}
          className="h-24 w-24 rounded-[14px] border-2 border-gray-200 object-cover"
        />
        <div className="flex-1 min-w-[240px]">
          <h1 className="text-[28px] font-semibold text-gray-900">{listing.name}</h1>
          <p className="mt-1 text-[15px] text-gray-500">{listing.tagline}</p>
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <span className="text-[#f5a623] text-[13px]">{renderStars(listing.ratingAverage)}</span>
            <span className="text-sm font-medium text-gray-700">{listing.ratingAverage.toFixed(1)}</span>
            <span className="text-xs text-blue-500">({listing.reviewCount} reviews)</span>
            {listing.isVerified && (
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-medium text-green-700">Verified</span>
            )}
            {listing.isFeatured && (
              <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[11px] font-medium text-yellow-700">Featured</span>
            )}
          </div>
          <div className="mt-2 flex gap-1.5 flex-wrap">
            {listing.platformTags?.map((p) => (
              <span key={p} className="text-xs rounded-full py-[3px] px-2.5 border border-gray-300 text-gray-700 bg-gray-50">{p}</span>
            ))}
          </div>
        </div>
      </div>

      {listing.shortDescription && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900">About</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{listing.shortDescription}</p>
        </div>
      )}

      {listing.longDescription && (
        <div className="mt-4">
          <p className="text-sm leading-relaxed text-gray-600">{listing.longDescription}</p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {listing.website && (
          <div>
            <span className="text-xs font-medium text-gray-400 uppercase">Website</span>
            <a href={listing.website} target="_blank" rel="noopener noreferrer" className="block text-sm text-blue-500 hover:underline">
              {listing.website}
            </a>
          </div>
        )}
        {listing.contactEmail && (
          <div>
            <span className="text-xs font-medium text-gray-400 uppercase">Contact</span>
            <a href={`mailto:${listing.contactEmail}`} className="block text-sm text-blue-500 hover:underline">{listing.contactEmail}</a>
          </div>
        )}
        {listing.pricingModel && (
          <div>
            <span className="text-xs font-medium text-gray-400 uppercase">Pricing</span>
            <p className="text-sm text-gray-700 capitalize">{listing.pricingModel}</p>
          </div>
        )}
        {typeof listing.startingPrice === "number" && (
          <div>
            <span className="text-xs font-medium text-gray-400 uppercase">Starting price</span>
            <p className="text-sm text-gray-700">
              {listing.currency ?? "$"}{listing.startingPrice}
            </p>
          </div>
        )}
        {listing.freeTrialAvailable && (
          <div>
            <span className="text-xs font-medium text-gray-400 uppercase">Free trial</span>
            <p className="text-sm text-green-700">Available</p>
          </div>
        )}
      </div>

      {listing.featureTags.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900">Features</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {listing.featureTags.map((t) => (
              <span key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">{t}</span>
            ))}
          </div>
        </div>
      )}

      {listing.categoryTags.length > 0 && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold text-gray-900">Categories</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {listing.categoryTags.map((t) => (
              <span key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">{t}</span>
            ))}
          </div>
        </div>
      )}

      {listing.usedBy && listing.usedBy.count > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900">Used by</h2>
          <div className="mt-2 flex items-center gap-3 flex-wrap">
            {listing.usedBy.companies.map((c) => (
              <div key={c.id} className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                {c.logo && <img src={c.logo} alt={c.name} className="h-6 w-6 rounded object-cover" />}
                <span className="text-sm font-medium text-gray-700">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {reviews.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900">Reviews ({reviews.length})</h2>
          <div className="mt-4 space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-2">
                  {r.user.avatar && <img src={r.user.avatar} alt={r.user.name} className="h-8 w-8 rounded-full" />}
                  <span className="text-sm font-medium text-gray-900">{r.user.name}</span>
                  <span className="text-xs text-gray-400">{r.createdAt}</span>
                </div>
                <div className="mt-1 text-[#f5a623] text-sm">{renderStars(r.rating)}</div>
                {r.title && <p className="mt-1 text-sm font-medium text-gray-900">{r.title}</p>}
                <p className="mt-1 text-sm text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
      <Footer />
    </div>
  );
}

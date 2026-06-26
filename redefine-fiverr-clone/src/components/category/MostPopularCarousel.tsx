"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CategoryCardItem } from "@/types/category";

interface MostPopularCarouselProps {
  heading: string;
  items: CategoryCardItem[];
  emptyMessage: string;
}

const COLORS = [
  "bg-[#00732e]",
  "bg-[#ff7640]",
  "bg-[#003912]",
  "bg-[#4d1727]",
  "bg-[#687200]",
  "bg-[#254200]",
  "bg-[#8a2b06]",
  "bg-[#1d5a1d]",
];

/** Carousel matching Fiverr's "Popular services" card style. */
export default function MostPopularCarousel({ heading, items, emptyMessage }: MostPopularCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [items]);

  if (items.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-fiverr-gray">{emptyMessage}</p>
    );
  }

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
    scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[24px] font-bold text-[#222325]">{heading}</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e5e7] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.2279 0.690653L7.84662 1.30934C7.99306 1.45578 7.99306 1.69322 7.84662 1.83968L2.19978 7.5L7.84662 13.1603C7.99306 13.3067 7.99306 13.5442 7.84662 13.6907L7.2279 14.3094C7.08147 14.4558 6.84403 14.4558 6.69756 14.3094L0.153374 7.76518C0.00693607 7.61875 0.00693607 7.38131 0.153374 7.23484L6.69756 0.690653C6.84403 0.544184 7.08147 0.544184 7.2279 0.690653Z" fill="#404145" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e5e7] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg width="8" height="16" viewBox="0 0 8 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.772126 1.19065L0.153407 1.80934C0.00696973 1.95578 0.00696973 2.19322 0.153407 2.33969L5.80025 8L0.153407 13.6603C0.00696973 13.8067 0.00696973 14.0442 0.153407 14.1907L0.772126 14.8094C0.918563 14.9558 1.156 14.9558 1.30247 14.8094L7.84666 8.26519C7.99309 8.11875 7.99309 7.88131 7.84666 7.73484L1.30247 1.19065C1.156 1.04419 0.918563 1.04419 0.772126 1.19065Z" fill="#404145" />
            </svg>
          </button>
        </div>
      </div>

      {/* TRACK */}
      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="scrollbar-hide flex gap-[22px] overflow-x-auto pb-6 scroll-smooth px-[4px]"
      >
        {items.map((item, index) => {
          const color = COLORS[index % COLORS.length];
          return (
            <Link
              key={item.slug}
              href={item.href}
              className={`flex flex-col justify-between flex-shrink-0 rounded-[12px] overflow-hidden cursor-pointer transition-all duration-300 hover:brightness-110 ${color} mb-3`}
              style={{ width: "200px", height: "266px", padding: "25px 6px 6px 6px" }}
            >
              <h3 className="text-[17px] font-bold text-white leading-[1.2] px-2 line-clamp-2">
                {item.label}
              </h3>
              {item.image && (
                <div className="relative h-[157px] w-[188px] mx-auto overflow-hidden rounded-[8px]">
                  <img src={item.image} alt={item.label} className="h-full w-full object-cover" />
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

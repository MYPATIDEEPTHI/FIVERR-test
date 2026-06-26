"use client";

import { useRef } from "react";
import type { CategoryCardItem } from "@/types/category";

interface CategoryCardCarouselProps {
  items: CategoryCardItem[];
  emptyMessage: string;
  itemsPerView?: number;
  onCategorySelect?: (category: string) => void;
}

const DEFAULT_CATEGORY_IMAGE = "/download.svg";
const GAP_PX = 16;

export default function CategoryCardCarousel({
  items,
  emptyMessage,
  itemsPerView = 9,
  onCategorySelect,
}: CategoryCardCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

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

  const itemWidth = `calc((100% - ${(itemsPerView - 1) * GAP_PX}px) / ${itemsPerView})`;

  return (
    <div className="relative group/carousel">
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scroll("left")}
        aria-label="Scroll categories left"
        className="absolute left-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full border border-[#e4e5e7] flex items-center justify-center shadow-[0_2px_5px_rgba(0,0,0,0.15)] z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-gray-50"
      >
        <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.2279 0.690653L7.84662 1.30934C7.99306 1.45578 7.99306 1.69322 7.84662 1.83968L2.19978 7.5L7.84662 13.1603C7.99306 13.3067 7.99306 13.5442 7.84662 13.6907L7.2279 14.3094C7.08147 14.4558 6.84403 14.4558 6.69756 14.3094L0.153374 7.76518C0.00693607 7.61875 0.00693607 7.38131 0.153374 7.23484L6.69756 0.690653C6.84403 0.544184 7.08147 0.544184 7.2279 0.690653Z" fill="#62646a" /></svg>
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scroll("right")}
        aria-label="Scroll categories right"
        className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full border border-[#e4e5e7] flex items-center justify-center shadow-[0_2px_5px_rgba(0,0,0,0.15)] z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-gray-50"
      >
        <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.772126 1.19065L0.153407 1.80934C0.00696973 1.95578 0.00696973 2.19322 0.153407 2.33969L5.80025 8L0.153407 13.6603C0.00696973 13.8067 0.00696973 14.0442 0.153407 14.1907L0.772126 14.8094C0.918563 14.9558 1.156 14.9558 1.30247 14.8094L7.84666 8.26519C7.99309 8.11875 7.99309 7.88131 7.84666 7.73484L1.30247 1.19065C1.156 1.04419 0.918563 1.04419 0.772126 1.19065Z" fill="#62646a" /></svg>
      </button>

      {/* Explore heading */}
      <h2 className="mt-8 mb-4 text-2xl font-bold text-[#222325]">Explore all categories</h2>

      {/* Carousel track */}
      <div
        ref={scrollRef}
        className="flex gap-4 scrollbar-hide snap-x snap-mandatory"
      >
        {items.map((item) => (
          <button
            key={item.slug}
            onClick={() => onCategorySelect?.(item.label)}
            className="group relative flex h-[150px] flex-shrink-0 snap-start flex-col items-start gap-4 overflow-hidden rounded-2xl border border-[#efeff0] bg-white p-6 transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:border-white cursor-pointer text-left bg-transparent border-none"
            style={{ width: itemWidth, minWidth: itemWidth, flexBasis: itemWidth }}
          >
            {/* THE BLUSH EFFECT */}
            <div
              className="absolute right-0 top-0 h-28 w-28 rounded-full opacity-0 blur-[30px] transition-opacity duration-500 group-hover:opacity-100 z-0"
              style={{
                background: "radial-gradient(circle, rgba(29, 191, 115, 0.35) 0%, rgba(29, 191, 115, 0.05) 70%, transparent 100%)"
              }}
            />

            {/* ICON */}
            <div className="relative z-10 h-7 w-7 flex-shrink-0">
              <img
                src={item.image || DEFAULT_CATEGORY_IMAGE}
                alt={item.label}
                className="h-full w-full object-contain"
              />
            </div>

            {/* LABEL */}
            <h3 className="relative z-10 text-[17px] font-bold leading-[1.3] text-[#222325]">
              {item.label}
            </h3>
          </button>
        ))}
      </div>
    </div>
  );
}

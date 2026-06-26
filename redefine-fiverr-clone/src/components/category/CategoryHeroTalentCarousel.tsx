"use client";

import React, { useEffect, useState } from "react";
import HeroTalentCard from "@/components/category/HeroTalentCard";
import { getHeroCarouselSlides } from "@/lib/hero-carousel-data";
import type { StackLayer, CategoryHeroTalentCarouselProps } from "@/types";

const ROTATE_MS = 3000;
const VISIBLE_STACK = 3;

/** 0 = front, higher = further back (left + up, shorter). */
function stackOffset(index: number, activeIndex: number, total: number): number {
  return (index - activeIndex + total) % total;
}

function stackLayer(offset: number): StackLayer {
  if (offset === 0) {
    return { size: "lg", right: 0, bottom: 0, zIndex: 30, opacity: 1 };
  }
  if (offset === 1) {
    return { size: "md", right: 48, bottom: 36, zIndex: 20, opacity: 0.88 };
  }
  return { size: "sm", right: 96, bottom: 56, zIndex: 10, opacity: 0.52 };
}


const CategoryHeroTalentCarousel: React.FC<CategoryHeroTalentCarouselProps> = ({ categorySlug }) => {
  const slides = getHeroCarouselSlides(categorySlug);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <div className="relative mt-10 flex justify-end lg:mt-12" data-testid="talents-carousel">
      <div className="relative h-[500px] w-[400px] overflow-visible">
        {slides.map((talent, index) => {
          const offset = stackOffset(index, activeIndex, slides.length);
          if (offset >= VISIBLE_STACK) return null;

          const layer = stackLayer(offset);

          return (
            <div
              key={`${talent.slug}-${offset === 0 ? "active" : offset}`}
              className="group absolute cursor-pointer transition-all duration-500 ease-in-out will-change-[right,bottom,opacity]"
              style={{
                right: layer.right,
                bottom: layer.bottom,
                zIndex: layer.zIndex,
                opacity: layer.opacity,
              }}
              aria-hidden={offset !== 0}
            >
              <HeroTalentCard talent={talent} categorySlug={categorySlug} stackSize={layer.size} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryHeroTalentCarousel;

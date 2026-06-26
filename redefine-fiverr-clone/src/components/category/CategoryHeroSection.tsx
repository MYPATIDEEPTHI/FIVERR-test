import React from "react";
// import CategoryHeroCopy from "./CategoryHeroCopy";
import type { CategoryHeroCopyConfig } from "@/types";

interface CategoryHeroSectionProps {
  config: CategoryHeroCopyConfig;
  carousel: React.ReactNode;
}

const CategoryHeroSection: React.FC<CategoryHeroSectionProps> = ({ config, carousel }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
        {/* <CategoryHeroCopy config={config} /> */}
        <div className="w-full">
          <h1 className="paragraph-xs mb-2 whitespace-nowrap font-regular uppercase leading-2 text-white opacity-70">
            {config.eyebrow}
          </h1>
          <h2 className="mb-6 break-words pb-1 text-2xl font-semibold leading-7 text-white md:mb-5 md:text-3xl md:leading-8 lg:mb-5">
            {config.titleLine1Suffix}
          </h2>
          <p className="mb-6 text-base font-light leading-relaxed text-white lg:mb-4">{config.description}</p>
        </div>
      </div>
      <div className="flex-1">
        {carousel}
      </div>
    </div>
  );
};

export default CategoryHeroSection;

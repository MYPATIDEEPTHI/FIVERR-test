import React from 'react';
import type { SubCategoryCarouselProps } from '@/types';

const SubCategoryCarousel: React.FC<SubCategoryCarouselProps> = ({ subCategories }) => {
    return (
        <div className="relative mb-8 group border-b border-[#e4e5e7] py-8">
            <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide pb-2">
                {subCategories.map((sub, i) => (
                    <button key={i} className="flex-shrink-0 flex items-center gap-4 bg-white border border-[#e4e5e7] rounded-full p-3 w-[250px] h-20 hover:border-black transition-all shadow-sm">
                        <div className="w-14 h-14 bg-[#f5f5f5] rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                            <img src={sub.icon} alt={sub.name} className="w-8 h-8 object-contain" />
                        </div>
                        <span className="font-bold text-[#222325] text-[14px] text-left leading-tight line-clamp-2">{sub.name}</span>
                    </button>
                ))}
            </div>
            <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full h-10 w-10 flex items-center justify-center border border-gray-200 z-10 hover:scale-110 transition-transform opacity-0 group-hover:opacity-100">
                <svg width="12" height="12" viewBox="0 0 8 16" fill="#404145"><path d="m.772 1.19-.619.62a.375.375 0 0 0 0 .53L5.8 8 .153 13.66a.375.375 0 0 0 0 .53l.62.62a.375.375 0 0 0 .53 0l6.544-6.545a.375.375 0 0 0 0-.53L1.302 1.19a.375.375 0 0 0-.53 0Z"></path></svg>
            </button>
        </div>
    );
};

export default SubCategoryCarousel;

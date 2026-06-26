"use client";

import React from 'react';

const FilterBar: React.FC = () => {
    // The header is now permanently sticky and its height is constant (~126px) on category pages.
    // We set a fixed sticky top to ensure it stays perfectly below the category links.
    return (
        <div
            className="sticky top-[126px] z-40 bg-white"
        >
            <div className="mx-auto max-w-[1400px]">
                <div className="flex flex-wrap items-center justify-between gap-6 py-4 mt-6">
                    <div className="flex flex-wrap gap-3">
                        {['Service options', 'Seller details', 'Budget', 'Delivery time'].map(filter => (
                            <button key={filter} className="flex items-center gap-2 border border-[#e4e5e7] rounded-lg px-5 py-2.5 font-bold text-[#222325] hover:border-black transition-all text-[16px] bg-white">
                                {filter}
                                <svg width="10" height="7" viewBox="0 0 14 9" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="opacity-60">
                                    <path d="M.19 1.272.81.653a.375.375 0 0 1 .53 0L7 6.3 12.66.653a.375.375 0 0 1 .53 0l.62.62a.375.375 0 0 1 0 .53L7.264 8.346a.375.375 0 0 1-.53 0L.19 1.802a.375.375 0 0 1 0-.53Z"></path>
                                </svg>
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-10 h-6 bg-[#dadbdd] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#1dbf73]"></div>
                            </label>
                            <span className="font-bold text-[#222325] text-[16px]">Pro services</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-10 h-6 bg-[#dadbdd] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#1dbf73]"></div>
                            </label>
                            <span className="font-bold text-[#222325] text-[16px]">Instant response</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;

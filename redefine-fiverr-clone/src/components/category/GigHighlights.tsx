"use client";

import React from 'react';

const GigHighlights = () => {
    return (
        <div className="flex flex-col gap-6 py-10 border-b border-[#e4e5e7]">
            {/* RealEstate Club's Choice */}
            <div className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-[#404145] rounded-full text-white text-[12px] font-bold">
                    fi
                </div>
                <div className="flex flex-col gap-1">
                    <b className="text-[16px] text-[#404145]">RealEstate Club's Choice</b>
                    <p className="text-[14px] text-[#74767e]">RealEstate Club's Choice recommends services that people loved for superb work and delivery</p>
                </div>
            </div>

            {/* Top Rated */}
            <div className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="#404145" strokeWidth="1.5"><path strokeLinejoin="round" d="M7.36 1.93a.717.717 0 0 1 1.28 0l1.568 3.078c.104.205.3.347.526.383l3.41.543c.579.092.81.8.396 1.215l-2.442 2.448a.72.72 0 0 0-.2.618l.538 3.417a.717.717 0 0 1-1.034.75l-3.076-1.567a.72.72 0 0 0-.652 0l-3.076 1.567a.717.717 0 0 1-1.034-.75l.538-3.417a.72.72 0 0 0-.2-.618L1.46 7.149a.717.717 0 0 1 .395-1.215l3.41-.543a.72.72 0 0 0 .527-.383z"></path></svg>
                </div>
                <div className="flex flex-col gap-1">
                    <b className="text-[16px] text-[#404145]">Top Rated</b>
                    <p className="text-[14px] text-[#74767e]">Top Rated sellers are individually selected by RealEstate Club after meeting specific benchmarks for quality and service.</p>
                </div>
            </div>

            {/* Buyers keep returning */}
            <div className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="#404145" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5v-1.5m8.5 1.5v-1.5m-6.574-1.5c-.888 0-1.611-.72-1.611-1.65a4.032 4.032 0 0 1 .15-.992c.162-.518.528-.962.903-1.35C5.83 5.76 6.743 4.5 8 4.5s2.17 1.26 2.882 2.008c.375.388.741.832.903 1.35.1.32.15.655.151.992 0 .93-.723 1.65-1.611 1.65H5.676Z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M11 6.5a3 3 0 1 0-6 0c0 .927.42 1.755 1.077 2.298C5.244 9.177 5 9.775 5 10.425a1.825 1.825 0 0 0 1.825 1.825h2.35A1.825 1.825 0 0 0 11 10.425c0-.65-.244-1.248-.65-1.627.657-.543 1.077-1.371 1.077-2.298Z"></path></svg>
                </div>
                <div className="flex flex-col gap-1">
                    <b className="text-[16px] text-[#404145]">Buyers keep returning</b>
                    <p className="text-[14px] text-[#74767e]">Awais has an exceptional number of repeat buyers</p>
                </div>
            </div>
        </div>
    );
};

export default GigHighlights;

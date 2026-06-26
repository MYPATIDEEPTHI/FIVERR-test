"use client";

import React, { useRef } from 'react';

const guideItems = [
    {
        src: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_860,dpr_1.0/v1/attachments/generic_asset/asset/0c7c1b07050e6ea2a0901861b48b6264-1658846941284/side%20hustle.jpeg",
        title: "Start a side business"
    },
    {
        src: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_860,dpr_1.0/v1/attachments/generic_asset/asset/687d698a96f4eef875648319685ffeed-1687027332007/1685561103924-12profitableecommercebusinessideasyoucanstarttoday.jpg",
        title: "Ecommerce business Ideas"
    },
    {
        src: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_860,dpr_1.0/v1/attachments/generic_asset/asset/5907f56b0e099c84efe5f480840f43a2-1593446948907/home%20based%20online%20business-fiverr.jpg",
        title: "Start an online business and work from home"
    },
    {
        src: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_860,dpr_1.0/v1/attachments/generic_asset/asset/8b1dcc55f5c8582b04aee0b995ae5327-1683590934905/1682363178357-Howtobuildawebsitefromscratch.jpg",
        title: "Build a website from scratch"
    },
    {
        src: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_860,dpr_1.0/v1/attachments/generic_asset/asset/309ac0d5d01de83b832e421b316352a8-1690708285578/05%20-%20Article%20Cover.jpg",
        title: "Grow your business with AI"
    },
    {
        src: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_860,dpr_1.0/v1/attachments/generic_asset/asset/10f680cb84a2f3ef4473ecfdede3a1ba-1593438129320/business%20logo%20design-fiverr%20guide.jpg",
        title: "Create a logo for your business"
    }
];

const FiverrGuides = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollNext = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 450, behavior: 'smooth' });
        }
    };

    const scrollPrev = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -450, behavior: 'smooth' });
        }
    };

    return (
        <section className="w-full pb-28">
            <div className="mx-auto max-w-[1400px] px-6 py-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-[32px] font-normal text-[#404145]">
                        Guides to help you grow
                    </h2>
                    <a href="#" className="text-sm font-semibold text-[#62646a] hover:underline">
                        See more guides
                    </a>
                </div>

                <div className="relative group">
                    <div
                        ref={scrollContainerRef}
                        className="scrollbar-hide flex gap-6 overflow-x-auto pb-4 scroll-smooth"
                    >
                        {guideItems.map((guide, index) => (
                            <div
                                key={index}
                                className="flex flex-col flex-shrink-0 w-[calc(33.333%-16px)] cursor-pointer"
                            >
                                <div className="mb-4 overflow-hidden rounded-[8px]">
                                    <img
                                        src={guide.src}
                                        alt={guide.title}
                                        loading="lazy"
                                        className="w-full h-auto object-cover transition-all duration-300 hover:brightness-105"
                                    />
                                </div>
                                <h3 className="text-[18px] font-bold text-[#404145] leading-snug">
                                    {guide.title}
                                </h3>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={scrollPrev}
                        className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-105 group-hover:flex"
                    >
                        <svg width="12" height="12" viewBox="0 0 11 20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.742 18.068 2.674 10l8.068-8.068a1.365 1.365 0 0 0 0-1.932 1.365 1.365 0 0 0-1.932 0L.742 8.068a2.73 2.73 0 0 0 0 3.864l8.068 8.068a1.365 1.365 0 0 0 1.932 0c.532-.532.532-1.4 0-1.932Z" fill="#404145" />
                        </svg>
                    </button>
                    <button
                        onClick={scrollNext}
                        className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-105 group-hover:flex"
                    >
                        <svg width="12" height="12" viewBox="0 0 11 20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M.258 1.932 8.326 10l-8.068 8.068a1.365 1.365 0 0 0 0 1.932 1.365 1.365 0 0 0 1.932 0l8.068-8.068a2.73 2.73 0 0 0 0-3.864L2.19 1.932a1.365 1.365 0 0 0-1.932 0c-.532.532-.532 1.4 0 1.932Z" fill="#404145" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FiverrGuides;


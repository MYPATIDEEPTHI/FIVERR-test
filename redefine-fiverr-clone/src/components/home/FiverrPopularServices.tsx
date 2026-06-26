"use client";

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSubCategories } from "@/lib/data/sub-categories-service";

const services = [
    {
        title: "Website Development",
        image: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_188,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156477/website-development.png",
        imageSmall: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_130,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156477/website-development.png",
        color: "bg-[#003912]"
    },
    {
        title: "Software Development",
        image: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_188,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156476/software-development.png",
        imageSmall: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_130,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156476/software-development.png",
        color: "bg-[#003912]"
    },
    {
        title: "Social Media Marketing",
        image: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_188,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156476/social-media-marketing.png",
        imageSmall: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_130,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156476/social-media-marketing.png",
        color: "bg-[#003912]"
    },
    {
        title: "AI Development",
        image: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_188,dpr_1.0/v1/attachments/generic_asset/asset/4d23a927c9a0acf93aac6642714de09f-1745826013295/AI%20Development.png",
        imageSmall: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_130,dpr_1.0/v1/attachments/generic_asset/asset/4d23a927c9a0acf93aac6642714de09f-1745826013295/AI%20Development.png",
        color: "bg-[#003912]"
    },
    {
        title: "Logo Design",
        image: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_188,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156494/logo-design.png",
        imageSmall: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_130,dpr_1.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156494/logo-design.png",
        color: "bg-[#003912]"
    },
    {
        title: "Website Design",
        image: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_188,dpr_1.0/v1/attachments/generic_asset/asset/9d03d60a4fbbbed75ac139f57819ab74-1745826123751/Website%20Design.png",
        imageSmall: "https://fiverr-res.cloudinary.com/q_auto,f_auto,w_130,dpr_1.0/v1/attachments/generic_asset/asset/9d03d60a4fbbbed75ac139f57819ab74-1745826123751/Website%20Design.png",
        color: "bg-[#003912]"
    }
];

interface FiverrPopularServicesProps {
  selectedCategory?: string | null;
}

const FiverrPopularServices: React.FC<FiverrPopularServicesProps> = ({ selectedCategory }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [subCategories, setSubCategories] = useState<any[]>([]);
    const [loadingSubCategories, setLoadingSubCategories] = useState(false);

    useEffect(() => {
        const fetchSubCategories = async () => {
            if (selectedCategory) {
                console.log("Fetching sub-categories for:", selectedCategory);
                setLoadingSubCategories(true);
                try {
                    // Convert category label to slug format for API call
                    // Remove special characters like &, then convert spaces to hyphens
                    const slug = selectedCategory
                        .toLowerCase()
                        .replace(/&/g, '')
                        .replace(/\s+/g, '-')
                        .replace(/-+/g, '-') // Remove duplicate hyphens
                        .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
                    console.log("Using slug:", slug);
                    const subs = await getSubCategories(slug);
                    console.log("Fetched sub-categories:", subs);
                    console.log("Sub-categories count:", subs.length);
                    setSubCategories(subs);
                } catch (error) {
                    console.error("Failed to fetch sub-categories:", error);
                    setSubCategories([]);
                } finally {
                    setLoadingSubCategories(false);
                }
            }
        };

        fetchSubCategories();
    }, [selectedCategory]);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = 412; // Adjusted for new card width + gap
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="w-full bg-white">
            <div className="mx-auto max-w-[1400px] px-6 relative group">
                <h2 className="mb-8 mt-6 text-4xl font-bold text-[#404145]">
                    {selectedCategory || "Popular services"}
                </h2>

                {/* Only show services when no category is selected */}
                {!selectedCategory && (
                    <>
                        {/* Scroll Buttons (chevrons) - commented out as requested */}
                        {/**
                        <button
                            onClick={() => scroll('left')}
                            className="absolute left-2 top-[55%] z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.15)] transition-all hover:scale-110 active:scale-95 group-hover:opacity-100 md:opacity-0"
                            aria-label="left"
                        >
                            <span className="flex items-center justify-center" style={{ width: '16px', height: '16px', fill: '#62646A' }}>
                                <svg width="8" height="15" viewBox="0 0 8 15" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.2279 0.690653L7.84662 1.30934C7.99306 1.45578 7.99306 1.69322 7.84662 1.83968L2.19978 7.5L7.84662 13.1603C7.99306 13.3067 7.99306 13.5442 7.84662 13.6907L7.2279 14.3094C7.08147 14.4558 6.84403 14.4558 6.69756 14.3094L0.153374 7.76518C0.00693607 7.61875 0.00693607 7.38131 0.153374 7.23484L6.69756 0.690653C6.84403 0.544184 7.08147 0.544184 7.2279 0.690653Z"></path>
                                </svg>
                            </span>
                        </button>

                        <button
                            onClick={() => scroll('right')}
                            className="absolute right-2 top-[55%] z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.15)] transition-all hover:scale-110 active:scale-95 group-hover:opacity-100 md:opacity-0"
                            aria-label="right"
                        >
                            <span className="flex items-center justify-center" style={{ width: '16px', height: '16px', fill: '#62646A' }}>
                                <svg width="8" height="16" viewBox="0 0 8 16" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0.772126 1.19065L0.153407 1.80934C0.00696973 1.95578 0.00696973 2.19322 0.153407 2.33969L5.80025 8L0.153407 13.6603C0.00696973 13.8067 0.00696973 14.0442 0.153407 14.1907L0.772126 14.8094C0.918563 14.9558 1.156 14.9558 1.30247 14.8094L7.84666 8.26519C7.99309 8.11875 7.99309 7.88131 7.84666 7.73484L1.30247 1.19065C1.156 1.04419 0.918563 1.04419 0.772126 1.19065Z"></path>
                                </svg>
                            </span>
                        </button>
                        */}

                        <div
                            ref={scrollContainerRef}
                            className="scrollbar-hide flex gap-[22px] overflow-x-auto pb-6 scroll-smooth px-[4px]"
                        >
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    style={{
                                        width: '200px',
                                        height: '266px',
                                        padding: '25px 6px 6px 6px'
                                    }}
                                    className={`flex flex-col justify-between flex-shrink-0 rounded-[12px] overflow-hidden cursor-pointer transition-all duration-300 hover:brightness-110 ${service.color} mb-3`}
                                >
                                    <h3 className="text-[17px] font-bold text-white leading-[1.2] px-2 line-clamp-2">
                                        {service.title}
                                    </h3>
                                    <div className="relative h-[157px] w-[188px] mx-auto overflow-hidden rounded-[8px]">
                                        <picture>
                                            <source media="(max-width: 899px)" srcSet={service.imageSmall} width="130" height="108" />
                                            <source media="(min-width: 900px)" srcSet={service.image} width="188" height="157" />
                                            <img
                                                src={service.image}
                                                alt={service.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover"
                                            />
                                        </picture>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {/* Show sub-categories when a category is selected */}
                {selectedCategory && (
                    <>
                        {loadingSubCategories ? (
                            <p className="text-sm text-gray-500">Loading sub-categories...</p>
                        ) : subCategories.length > 0 ? (
                            <>
                                {/* Scroll Buttons (chevrons) */}
                                <button
                                    onClick={() => scroll('left')}
                                    className="absolute left-2 top-[55%] z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.15)] transition-all hover:scale-110 active:scale-95 group-hover:opacity-100 md:opacity-0"
                                    aria-label="left"
                                >
                                    <span className="flex items-center justify-center" style={{ width: '16px', height: '16px', fill: '#62646A' }}>
                                        <svg width="8" height="15" viewBox="0 0 8 15" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7.2279 0.690653L7.84662 1.30934C7.99306 1.45578 7.99306 1.69322 7.84662 1.83968L2.19978 7.5L7.84662 13.1603C7.99306 13.3067 7.99306 13.5442 7.84662 13.6907L7.2279 14.3094C7.08147 14.4558 6.84403 14.4558 6.69756 14.3094L0.153374 7.76518C0.00693607 7.61875 0.00693607 7.38131 0.153374 7.23484L6.69756 0.690653C6.84403 0.544184 7.08147 0.544184 7.2279 0.690653Z"></path>
                                        </svg>
                                    </span>
                                </button>

                                <button
                                    onClick={() => scroll('right')}
                                    className="absolute right-2 top-[55%] z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.15)] transition-all hover:scale-110 active:scale-95 group-hover:opacity-100 md:opacity-0"
                                    aria-label="right"
                                >
                                    <span className="flex items-center justify-center" style={{ width: '16px', height: '16px', fill: '#62646A' }}>
                                        <svg width="8" height="16" viewBox="0 0 8 16" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.772126 1.19065L0.153407 1.80934C0.00696973 1.95578 0.00696973 2.19322 0.153407 2.33969L5.80025 8L0.153407 13.6603C0.00696973 13.8067 0.00696973 14.0442 0.153407 14.1907L0.772126 14.8094C0.918563 14.9558 1.156 14.9558 1.30247 14.8094L7.84666 8.26519C7.99309 8.11875 7.99309 7.88131 7.84666 7.73484L1.30247 1.19065C1.156 1.04419 0.918563 1.04419 0.772126 1.19065Z"></path>
                                        </svg>
                                    </span>
                                </button>

                                <div
                                    ref={scrollContainerRef}
                                    className="scrollbar-hide flex gap-[22px] overflow-x-auto pb-6 scroll-smooth px-[4px]"
                                >
                                    {subCategories.map((sub, index) => (
                                        <Link
                                            key={index}
                                            href={`/categories/${selectedCategory.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}?subCategory=${sub.slug || sub.name?.toLowerCase().replace(/\s+/g, '-')}`}
                                            style={{
                                                width: '200px',
                                                height: '266px',
                                                padding: '25px 6px 6px 6px'
                                            }}
                                            className="flex flex-col justify-between flex-shrink-0 rounded-[12px] overflow-hidden cursor-pointer transition-all duration-300 hover:brightness-110 bg-[#003912] mb-3 no-underline"
                                        >
                                            <h3 className="text-[17px] font-bold text-white leading-[1.2] px-2 line-clamp-2">
                                                {sub.label || sub.name}
                                            </h3>
                                            <div className="relative h-[157px] w-[188px] mx-auto overflow-hidden rounded-[8px]">
                                                <img
                                                    src={sub.image || '/download (2).svg'}
                                                    alt={sub.label || sub.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <p className="text-sm text-gray-500">No sub-categories found for {selectedCategory}</p>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default FiverrPopularServices;


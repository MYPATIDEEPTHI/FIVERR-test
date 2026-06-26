"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import type { RecommendationCarouselProps } from '@/types';
import GigCard from './GigCard';

const RecommendationCarousel: React.FC<RecommendationCarouselProps> = ({ title, sellerLink, gigs, itemsPerView = 4 }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-[20px] font-bold text-[#404145]">
                    {title} {sellerLink && <Link href={sellerLink.href} className="text-[#222325] underline hover:no-underline ml-1">{sellerLink.name}</Link>}
                </h2>
            </div>

            <div className="relative group/carousel">
                {/* Left Arrow */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-[-20px] top-[40%] -translate-y-1/2 w-10 h-10 bg-white rounded-full border border-[#e4e5e7] flex items-center justify-center shadow-[0_2px_5px_rgba(0,0,0,0.15)] z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-gray-50"
                >
                    <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.2279 0.690653L7.84662 1.30934C7.99306 1.45578 7.99306 1.69322 7.84662 1.83968L2.19978 7.5L7.84662 13.1603C7.99306 13.3067 7.99306 13.5442 7.84662 13.6907L7.2279 14.3094C7.08147 14.4558 6.84403 14.4558 6.69756 14.3094L0.153374 7.76518C0.00693607 7.61875 0.00693607 7.38131 0.153374 7.23484L6.69756 0.690653C6.84403 0.544184 7.08147 0.544184 7.2279 0.690653Z" fill="#62646a" /></svg>
                </button>

                {/* Right Arrow */}
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-[-20px] top-[40%] -translate-y-1/2 w-10 h-10 bg-white rounded-full border border-[#e4e5e7] flex items-center justify-center shadow-[0_2px_5px_rgba(0,0,0,0.15)] z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-gray-50"
                >
                    <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.772126 1.19065L0.153407 1.80934C0.00696973 1.95578 0.00696973 2.19322 0.153407 2.33969L5.80025 8L0.153407 13.6603C0.00696973 13.8067 0.00696973 14.0442 0.153407 14.1907L0.772126 14.8094C0.918563 14.9558 1.156 14.9558 1.30247 14.8094L7.84666 8.26519C7.99309 8.11875 7.99309 7.88131 7.84666 7.73484L1.30247 1.19065C1.156 1.04419 0.918563 1.04419 0.772126 1.19065Z" fill="#62646a" /></svg>
                </button>

                {/* Grid/Carousel Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-[16px] overflow-x-auto scrollbar-hide snap-x snap-mandatory"
                >
                    {gigs.map((gig) => (
                        <div
                            key={gig.id}
                            className="flex-shrink-0 snap-start"
                            style={{
                                width: itemsPerView === 6 ? 'calc(16.666% - 13.33px)' : itemsPerView === 5 ? 'calc(20% - 12.8px)' : 'calc(25% - 12px)',
                                minWidth: itemsPerView === 6 ? 'calc(16.666% - 13.33px)' : itemsPerView === 5 ? 'calc(20% - 12.8px)' : 'calc(25% - 12px)',
                                flexBasis: itemsPerView === 6 ? 'calc(16.666% - 13.33px)' : itemsPerView === 5 ? 'calc(20% - 12.8px)' : 'calc(25% - 12px)'
                            }}
                        >
                            <GigCard gig={gig} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecommendationCarousel;

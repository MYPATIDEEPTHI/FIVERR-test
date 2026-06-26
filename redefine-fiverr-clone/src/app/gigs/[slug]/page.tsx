"use client";

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import GigDetails from '@/components/category/GigDetails';
import GigSidebar from '@/components/category/GigSidebar';
import RecommendationCarousel from '@/components/category/RecommendationCarousel';
import { CATEGORY_LINKS, GIGS } from '@/lib/constants';

export default function GigPage() {
    return (
        <div className="bg-white min-h-screen">
            <Header links={CATEGORY_LINKS} />

            {/* Main Content Area */}
            <div className="mx-auto max-w-[1280px] px-6 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Component Details */}
                    <div className="flex-1 min-w-0">
                        <GigDetails />
                    </div>

                    {/* Right: Sidebar */}
                    <div className="w-full lg:w-[400px]">
                        <GigSidebar />
                    </div>
                </div>
            </div>

            {/* Discovery Sections Area with Grey Background */}
            <div className="bg-[#f7f7f7] border-t border-[#e4e5e7] py-1.5 mt-10">
                <div className="mx-auto max-w-[1280px] px-6">
                    <RecommendationCarousel
                        title="More from"
                        sellerLink={{ name: "seomonster001", href: "/seomonster001" }}
                        gigs={GIGS.slice(0, 5)}
                        itemsPerView={5}
                    />

                        <RecommendationCarousel
                            title="People Who Viewed This Service Also Viewed"
                            gigs={GIGS.slice(0, 6)}
                            itemsPerView={6}
                        />

                        <RecommendationCarousel
                            title="Your Browsing History"
                            gigs={GIGS.slice(8, 11)}
                            itemsPerView={6}
                        />
                        <div className="flex justify-end mt-4">
                            <button className="text-[14px] text-[#74767e] hover:underline">Clear All</button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

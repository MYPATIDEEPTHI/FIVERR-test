"use client";

import React from 'react';
import ComparePackages from './ComparePackages';
import ReviewsSection from './ReviewsSection';
import SellerAbout from './SellerAbout';
import SkillsTags from './SkillsTags';
import GigHighlights from './GigHighlights';
import AboutThisGig from './AboutThisGig';

const GigDetails = () => {
    return (
        <div className="w-full">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 mb-6">
                <a href="/" className="p-1 hover:bg-[#f5f5f5] rounded group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16"><path stroke="#74767e" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m1.25 6.798 5.907-4.725a1.35 1.35 0 0 1 1.686 0l5.907 4.725M2.6 5.786v7.087c0 .746.604 1.35 1.35 1.35h8.1a1.35 1.35 0 0 0 1.35-1.35V5.786M8 9.468v1.717" vector-effect="non-scaling-stroke"></path></svg>
                </a>
                <span className="text-[#b5b6ba]">/</span>
                <a href="#" className="text-[14px] text-[#74767e] hover:underline">Digital Marketing</a>
                <span className="text-[#b5b6ba]">/</span>
                <a href="#" className="text-[14px] text-[#74767e] hover:underline">Search Engine Optimization (SEO)</a>
                <span className="text-[#b5b6ba]">/</span>
                <a href="#" className="text-[14px] text-[#74767e] hover:underline">Off-Page SEO</a>
            </nav>

            <h1 className="text-[28px] font-bold text-[#404145] leading-[1.2] mb-6">
                I will increase domain rating DR 70 ahrefs moz authority da
            </h1>

            <SellerAbout />
            <SkillsTags />
            <GigHighlights />
            <ReviewsSection />
            <AboutThisGig />
            <ComparePackages />

            {/* Related Tags */}
            <div className="mt-16 pb-16">
                <h2 className="text-[20px] font-bold text-[#404145] mb-6">Related tags</h2>
                <div className="flex flex-wrap gap-2">
                    {['Ahrefs dr', 'Domain rating', 'Increase dr', 'Domain authority', 'Moz da'].map((tag) => (
                        <span key={tag} className="px-3.5 py-1.5 bg-white border border-[#e4e5e7] hover:border-[#969696] rounded text-[14px] text-[#74767e] font-medium cursor-pointer transition-colors">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GigDetails;

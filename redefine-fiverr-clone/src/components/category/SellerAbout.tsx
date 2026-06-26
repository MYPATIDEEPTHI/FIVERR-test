"use client";

import React from 'react';

const SellerAbout = () => {
    return (
        <div className="mt-16 mb-10 border-[#e4e5e7]">
            <div className="flex flex-col gap-6">
                {/* Seller Profile Header */}
                <div className="flex gap-4">
                    <div className="w-[110px] h-[110px] rounded-full overflow-hidden flex-shrink-0 bg-[#0d1b3e] flex items-center justify-center p-4">
                        <img
                            src="https://fiverr-res.cloudinary.com/image/upload/t_profile_original,q_auto,f_auto/v1/attachments/profile/photo/a9e29facbc7c2e660a84e58fc3b656e6-1630854369398/c0589660-f09a-4858-b4b0-c8ddec4bc8ad.png"
                            alt="Awais"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                            <span className="text-[16px] font-bold text-[#222325]">Awais</span>
                            <div className="bg-[#222325] text-white px-2 py-0.5 rounded text-[12px] font-bold flex flex-col leading-tight scale-90 origin-left">
                                <span className="text-[10px] font-normal">RealEstate Club's</span>
                                Choice
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="flex items-center gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} width="14" height="14" viewBox="0 0 16 15" fill="#222325"><path d="M16 5.81285C16 5.98299 15.875 6.14367 15.75 6.26654L12.2596 9.61248L13.0865 14.3384C13.0962 14.4045 13.0962 14.4612 13.0962 14.5274C13.0962 14.7732 12.9808 15 12.7019 15C12.5673 15 12.4327 14.9527 12.3173 14.8866L8 12.656L3.68269 14.8866C3.55769 14.9527 3.43269 15 3.29808 15C3.01923 15 2.89423 14.7732 2.89423 14.5274C2.89423 14.4612 2.90385 14.4045 2.91346 14.3384L3.74038 9.61248L0.240385 6.26654C0.125 6.14367 0 5.98299 0 5.81285C0 5.5293 0.298077 5.41588 0.538462 5.37807L5.36539 4.68809L7.52885 0.387524C7.61539 0.207939 7.77885 0 8 0C8.22115 0 8.38462 0.207939 8.47115 0.387524L10.6346 4.68809L15.4615 5.37807C15.6923 5.41588 16 5.5293 16 5.81285Z"></path></svg>
                                ))}
                            </div>
                            <span className="font-bold text-[14px] text-[#222325]">4.9</span>
                            <span className="text-[#74767e] text-[14px]">(653)</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[14px] text-[#404145]">
                            <span className="flex items-center gap-1.5 leading-none">
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10.362 7.325a2.362 2.362 0 1 1-4.725 0 2.362 2.362 0 0 1 4.725 0Z"></path><path d="M14.075 7.325C14.075 12.05 8 14.75 8 14.75s-6.075-2.7-6.075-7.425a6.075 6.075 0 0 1 12.15 0Z"></path></svg>
                                Pakistan
                            </span>
                            <span className="flex items-center gap-1.5 leading-none">
                                <svg width="14" height="14" viewBox="0 0 16 17" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M1.25 7.185c0-3.375 2.7-5.062 6.75-5.062s6.75 1.687 6.75 5.062-2.7 5.063-6.75 5.063v2.025s-6.75-2.025-6.75-7.088"></path></svg>
                                I speak English, Thai, German
                            </span>
                            <span className="flex items-center gap-1.5 leading-none">
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M1.925 5.3a.675.675 0 0 1-.675-.675V2.6c0-.373.302-.675.675-.675h12.15c.373 0 .675.302.675.675v2.025a.675.675 0 0 1-.675.675m-12.15 0h12.15m-12.15 0v7.425c0 .745.604 1.35 1.35 1.35h9.45a1.35 1.35 0 0 0 1.35-1.35V5.3M6.65 8.675h2.7"></path></svg>
                                13,200 orders completed
                            </span>
                        </div>
                        <button className="mt-2 w-fit h-[36px] px-6 border border-[#222325] text-[#222325] rounded font-bold text-[14px] hover:bg-[#f5f5f5] transition-all">
                            Contact me
                        </button>
                    </div>
                </div>

                {/* Seller Bio */}
                <div className="max-w-[700px]">
                    <h3 className="text-[16px] font-bold text-[#404145] mb-2 font-sans">SEO is what i love</h3>
                    <p className="text-[14px] text-[#62646a] leading-[1.6]">
                        I have been dedicating my professional career to SEO since 2015, during which time I have successfully assisted numerous clients in expanding their businesses. With a specialization in achieving top r...
                    </p>
                    <button className="text-[14px] font-bold text-[#222325] underline mt-1">
                        Read More
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SellerAbout;

"use client";

import React, { useState } from 'react';

const AboutThisGig = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="mt-16 mb-20">
            <div className="flex flex-col gap-6">
                <div>
                    <h2 className="text-[20px] font-bold text-[#404145] mb-6">About this Gig</h2>
                    <div className={`text-[#404145] text-[16px] leading-[1.6] space-y-4 max-w-[700px] ${!isExpanded ? 'max-h-[120px] overflow-hidden' : ''}`}>
                        <p>Everyone wants to rank on the top page of google & to be ranked on the top your website should have very high authority or at least better than your competitors.I am here to help you to boost the <strong>Ahrefs Domain rating DR & Moz Domain Authority DA</strong> Quickly.</p>

                        {isExpanded && (
                            <>
                                <p><strong>Ahrefs and Moz</strong> are currently two of the most renowned SEO tools available. They evaluate a website's authority using metrics known as <strong>DR (Domain Rating) and DA (Domain Authority)</strong>, respectively. These metrics range from 0 to 100, with higher scores reflecting better link quality. I am here to assist you in enhancing your website's backlinks and overall authority.</p>

                                <p><strong>Features of This Gig:</strong></p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Guaranteed Domain Rating Improvement</li>
                                    <li>High-Quality DoFollow Links</li>
                                    <li>Fast Link Indexation</li>
                                    <li>Permanent Backlinks</li>
                                    <li>DR & DA Permanent Guarantee</li>
                                    <li>Expert Link Building Strategies</li>
                                    <li>White-Hat SEO Techniques</li>
                                    <li>Improved Organic Visibility</li>
                                    <li>Enhanced Website Authority</li>
                                    <li>Regular Progress Updates</li>
                                </ul>

                                <p>If you have any question in mind regarding my service do not hesitate to ask.I am always available to help.</p>
                            </>
                        )}
                    </div>
                    {!isExpanded && (
                        <button
                            onClick={() => setIsExpanded(true)}
                            className="text-[16px] font-bold text-[#222325] underline mt-2"
                        >
                            Read More
                        </button>
                    )}
                </div>

                {/* Internal Gig Gallery */}
                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    <div className="w-[115px] h-[75px] flex-shrink-0 rounded overflow-hidden border border-[#e4e5e7] hover:border-[#969696] cursor-pointer transition-colors">
                        <img
                            src="https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/314622556/original/af2e5dbb1e59645fb0564ee6810aef67633cbe59/increase-domain-rating-dr-70-ahrefs-moz-authority-da-using-seo-backlinks-service.png"
                            alt="Result 1"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="w-[115px] h-[75px] flex-shrink-0 rounded overflow-hidden border border-[#e4e5e7] hover:border-[#969696] cursor-pointer transition-colors">
                        <img
                            src="https://fiverr-res.cloudinary.com/images/t_smartwm/t_main1,q_auto,f_auto,q_auto,f_auto/v1/attachments/delivery/asset/e056438d18c0d702373e9d0092a77205-1753545546/1000007871/increase-domain-rating-dr-70-ahrefs-moz-authority-da-using-seo-backlinks-service.jpg"
                            alt="Result 2"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Expertise and Language */}
                <div className="flex flex-col gap-4 py-8 border-t border-[#e4e5e7]">
                    <div className="flex items-center gap-2 text-[14px]">
                        <span className="font-bold text-[#404145]">Industry expertise:</span>
                        <div className="flex items-center gap-2 text-[#62646a]">
                            <span>Agriculture</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Animals & pets</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Art & design</span>
                            <button className="font-bold text-[#222325] underline ml-2">+35 more</button>
                        </div>
                    </div>
                    <div className="flex items-start gap-2 text-[14px]">
                        <span className="font-bold text-[#404145] whitespace-nowrap">Language:</span>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#62646a]">
                            <span>Albanian</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Bengali</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Croatian</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Danish</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>English</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Filipino</span>
                            <span className="text-[#dadbdd]">•</span>
                            <span>Finnish</span>
                            <button className="font-bold text-[#222325] underline ml-2">+14 more</button>
                        </div>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="bg-[#fafafa] border border-[#e4e5e7] p-6 rounded-lg">
                    <div className="flex items-start gap-3">
                        <span className="text-[#74767e] mt-1">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M8 0.25C3.72009 0.25 0.25 3.72134 0.25 8C0.25 12.2812 3.72009 15.75 8 15.75C12.2799 15.75 15.75 12.2812 15.75 8C15.75 3.72134 12.2799 0.25 8 0.25ZM8 3.6875C8.72487 3.6875 9.3125 4.27513 9.3125 5C9.3125 5.72487 8.72487 6.3125 8 6.3125C7.27513 6.3125 6.6875 5.72487 6.6875 5C6.6875 4.27513 7.27513 3.6875 8 3.6875ZM9.75 11.625C9.75 11.8321 9.58209 12 9.375 12H6.625C6.41791 12 6.25 11.8321 6.25 11.625V10.875C6.25 10.6679 6.41791 10.5 6.625 10.5H7V8.5H6.625C6.41791 8.5 6.25 8.33209 6.25 8.125V7.375C6.25 7.16791 6.41791 7 6.625 7H8.625C8.83209 7 9 7.16791 9 7.375V10.5H9.375C9.58209 10.5 9.75 10.6679 9.75 10.875V11.625Z"></path>
                            </svg>
                        </span>
                        <div className="flex flex-col gap-2">
                            <h6 className="text-[14px] font-bold text-[#404145]">SEO service providers cannot guarantee results</h6>
                            <p className="text-[14px] text-[#62646a] leading-[1.4]">
                                SEO services offer implementation of SEO practices only, which may take weeks or months before any results begin to show.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutThisGig;

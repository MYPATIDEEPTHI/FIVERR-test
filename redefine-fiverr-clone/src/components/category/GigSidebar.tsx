"use client";

import React, { useState } from 'react';
import type { PackageType, Package } from "@/types";

const packages: Record<PackageType, Package> = {
    basic: {
        name: 'Basic',
        title: 'Silver',
        description: 'Increase Domain Rating Ahrefs 50 - Increase Domain Authority Moz - 30 - Permanent Non DROP',
        price: '₹7,723',
        deliveryTime: '14-day delivery'
    },
    standard: {
        name: 'Standard',
        title: 'Gold',
        description: 'Increase Domain Rating Ahrefs 60 - Increase Domain Authority Moz - 30 - Permanent Non DROP',
        price: '₹16,412',
        deliveryTime: '21-day delivery'
    },
    premium: {
        name: 'Premium',
        title: 'Platinum',
        description: 'Increase Domain Rating Ahrefs 70 - Increase Domain Authority Moz - 30 - Permanent Non DROP',
        price: '₹24,135',
        deliveryTime: '21-day delivery'
    }
};

const GigSidebar = () => {
    const [activeTab, setActiveTab] = useState<PackageType>('basic');
    const [isSaved, setIsSaved] = useState(false);

    const activePackage = packages[activeTab];

    return (
        <div className="w-full flex flex-col gap-4 sticky top-[138px]">
            {/* Action Buttons (Save/Share) */}
            <div className="flex items-center justify-end gap-2 mb-1 px-1">
                <div className="flex items-center gap-1 cursor-pointer group" onClick={() => setIsSaved(!isSaved)}>
                    <svg width="20" height="20" viewBox="0 0 16 16" fill={isSaved ? "#ff424d" : "none"} stroke={isSaved ? "#ff424d" : "#74767e"} strokeWidth="1.5">
                        <path d="M14.4469 1.95625C12.7344 0.496875 10.1875 0.759375 8.61561 2.38125L7.99999 3.01562L7.38436 2.38125C5.81561 0.759375 3.26561 0.496875 1.55311 1.95625C-0.409388 3.63125 -0.512513 6.6375 1.24374 8.45312L7.29061 14.6969C7.68124 15.1 8.31561 15.1 8.70624 14.6969L14.7531 8.45312C16.5125 6.6375 16.4094 3.63125 14.4469 1.95625Z"></path>
                    </svg>
                    <div className="relative ml-0.5 px-2 py-0.5 border border-[#e4e5e7] rounded bg-white min-w-[36px] flex items-center justify-center">
                        <span className="text-[13px] font-bold text-[#404145]">827</span>
                        <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white border-l border-b border-[#e4e5e7] rotate-45"></div>
                    </div>
                </div>
                <button className="w-9 h-9 border border-[#e4e5e7] rounded flex items-center justify-center bg-white hover:bg-gray-50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                        <path stroke="#404145" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.054 9.187v-3.31c0-1.167.947-2.114 2.114-2.114h4.582m0 0-2.311-2.31m2.311 2.31-2.311 2.312M5.044 3.013H2.752c-.83 0-1.502.646-1.502 1.442v8.651c0 .797.672 1.442 1.502 1.442h9.011c.83 0 1.502-.646 1.502-1.442v-2.442" vector-effect="non-scaling-stroke"></path>
                    </svg>
                </button>
                <button className="w-9 h-9 border border-[#e4e5e7] rounded flex items-center justify-center bg-white hover:bg-gray-50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                        <path stroke="#404145" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8h.005m4.992 0h.006m4.992 0H13" vector-effect="non-scaling-stroke"></path>
                    </svg>
                </button>
            </div>

            {/* Package Selector */}
            <div className="bg-white border border-[#e4e5e7] rounded shadow-sm overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-[#e4e5e7]">
                    {(['basic', 'standard', 'premium'] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-4 text-[15px] font-bold transition-all relative border-r border-[#e4e5e7] last:border-r-0
                                ${activeTab === tab ? 'text-[#222325]' : 'text-[#74767e] hover:text-[#222325]'}`}
                        >
                            {packages[tab].name}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#222325]" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex items-start justify-between mb-5">
                        <b className="text-[16px] text-[#404145] font-bold">{activePackage.title}</b>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[18px] font-normal text-[#404145]">{activePackage.price}</span>
                            <div className="cursor-help">
                                <svg width="14" height="14" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 14.5C10.866 14.5 14 11.366 14 7.5C14 3.63401 10.866 0.5 7 0.5C3.13401 0.5 0 3.63401 0 7.5C0 11.366 3.13401 14.5 7 14.5ZM7 13.1C3.90721 13.1 1.4 10.5928 1.4 7.5C1.4 4.40721 3.90721 1.9 7 1.9C10.0928 1.9 12.6 4.40721 12.6 7.5C12.6 10.5928 10.0928 13.1 7 13.1ZM7.7 4.7V3.5h-1.4v1.2H7.7ZM7.7 11.5V5.5h-1.4v6h1.4Z" fill="#404145" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <p className="text-[#62646a] text-[14px] leading-[1.5] mb-6">
                        {activePackage.description}
                    </p>

                    <div className="flex items-center gap-2 mb-6">
                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5ZM8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16Z" fill="#404145" />
                            <path d="M8.5 4H7V9H12V7.5H8.5V4Z" fill="#404145" />
                        </svg>
                        <b className="text-[14px] text-[#404145]">{activePackage.deliveryTime}</b>
                    </div>

                    <button className="w-full h-[48px] bg-[#000000] text-white rounded font-bold text-[15px] flex items-center justify-center gap-2 hover:bg-[#222325] transition-all">
                        Continue
                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 8H14" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <path d="M10 4L14 8L10 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Contact Seller Area */}
            <div className="bg-[#f7f7f7] rounded p-5 shadow-sm border border-[#e4e5e7]">
                <button className="w-full h-[44px] bg-white border border-[#404145] text-[#404145] rounded font-bold text-[15px] hover:bg-gray-50 transition-all">
                    Contact me
                </button>
            </div>
        </div>
    );
};

export default GigSidebar;

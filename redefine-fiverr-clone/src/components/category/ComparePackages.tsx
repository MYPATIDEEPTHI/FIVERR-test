"use client";

import React from 'react';

const ComparePackages = () => {
    return (
        <div className="mt-16 mb-20 overflow-x-auto">
            <h2 className="text-[20px] font-bold text-[#404145] mb-8">Compare packages</h2>
            <table className="w-full border-collapse border border-[#e4e5e7]">
                <colgroup>
                    <col className="w-[30%] bg-[#fafafa]" />
                    <col className="w-[23.33%]" />
                    <col className="w-[23.33%]" />
                    <col className="w-[23.33%]" />
                </colgroup>
                <thead>
                    <tr className="border-b border-[#e4e5e7]">
                        <th className="p-6 text-left text-[14px] font-bold text-[#404145]">Package</th>
                        <th className="p-6 text-left">
                            <div className="flex flex-col gap-2">
                                <span className="text-[18px] font-bold text-[#404145]">₹7,723</span>
                                <span className="text-[14px] font-bold text-[#404145]">Basic</span>
                                <span className="text-[14px] text-[#74767e] font-normal">Silver</span>
                            </div>
                        </th>
                        <th className="p-6 text-left">
                            <div className="flex flex-col gap-2">
                                <span className="text-[18px] font-bold text-[#404145]">₹16,412</span>
                                <span className="text-[14px] font-bold text-[#404145]">Standard</span>
                                <span className="text-[14px] text-[#74767e] font-normal">Gold</span>
                            </div>
                        </th>
                        <th className="p-6 text-left">
                            <div className="flex flex-col gap-2">
                                <span className="text-[18px] font-bold text-[#404145]">₹24,135</span>
                                <span className="text-[14px] font-bold text-[#404145]">Premium</span>
                                <span className="text-[14px] text-[#74767e] font-normal">Platinum</span>
                            </div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-[#e4e5e7]">
                        <td className="p-6 text-[14px] text-[#74767e] align-top">Description</td>
                        <td className="p-6 text-[14px] text-[#74767e] align-top">Increase Domain Rating Ahrefs 50 - Increase Domain Authority Moz - 30 - Permanent Non DROP</td>
                        <td className="p-6 text-[14px] text-[#74767e] align-top">Increase Domain Rating Ahrefs 60 - Increase Domain Authority Moz - 30 - Permanent Non DROP</td>
                        <td className="p-6 text-[14px] text-[#74767e] align-top">Increase Domain Rating Ahrefs 70 - Increase Domain Authority Moz - 30 - Permanent Non DROP</td>
                    </tr>
                    <tr className="border-b border-[#e4e5e7]">
                        <td className="p-6 text-[14px] text-[#74767e]">Delivery Time</td>
                        <td className="p-6 text-[14px] text-[#74767e]">14 days</td>
                        <td className="p-6 text-[14px] text-[#74767e]">21 days</td>
                        <td className="p-6 text-[14px] text-[#74767e]">21 days</td>
                    </tr>
                    <tr>
                        <td className="p-6 text-[14px] text-[#74767e] font-bold">Total</td>
                        <td className="p-6">
                            <div className="flex flex-col gap-4">
                                <span className="text-[18px] font-bold text-[#404145]">₹7,723</span>
                                <button className="w-full h-[40px] bg-[#222325] text-white rounded font-bold text-[14px] hover:bg-[#404145] transition-all">Select</button>
                            </div>
                        </td>
                        <td className="p-6">
                            <div className="flex flex-col gap-4">
                                <span className="text-[18px] font-bold text-[#404145]">₹16,412</span>
                                <button className="w-full h-[40px] bg-[#222325] text-white rounded font-bold text-[14px] hover:bg-[#404145] transition-all">Select</button>
                            </div>
                        </td>
                        <td className="p-6">
                            <div className="flex flex-col gap-4">
                                <span className="text-[18px] font-bold text-[#404145]">₹24,135</span>
                                <button className="w-full h-[40px] bg-[#222325] text-white rounded font-bold text-[14px] hover:bg-[#404145] transition-all">Select</button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default ComparePackages;

"use client";

import React from 'react';

const skills = [
    "SEO", "Backlinks", "On-page SEO", "Guest posting", "Technical SEO",
    "Digital marketing", "Keyword research", "Off-page SEO", "Website audit", "SEO audit"
];

const SkillsTags = () => {
    return (
        <div className="flex flex-wrap gap-2 mt-4 mb-10">
            {skills.map((skill, i) => (
                <div key={i} className="px-3 py-1.5 bg-[#f5f5f5] rounded-full text-[14px] text-[#62646a] font-medium border border-[#e4e5e7] hover:bg-[#efeff0] cursor-pointer transition-colors">
                    {skill}
                </div>
            ))}
            <div className="px-3 py-1.5 bg-[#f5f5f5] rounded-full text-[14px] text-[#62646a] font-medium border border-[#e4e5e7]">
                +2
            </div>
        </div>
    );
};

export default SkillsTags;

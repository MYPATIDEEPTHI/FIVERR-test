"use client";

import React, { useState } from 'react';

const communityMembers = [
    { title: "Designer", image: "/mashal-33f872c49bcda0de9f8885221576da31.jpg" },
    { title: "Developer", image: "/sunami-267bb7f3aef30a93da28c53c9b1e360d.jpg" },
    { title: "Writer", image: "/gore-1f4172b427d8f9e235315a4bef0005ba.jpg" },
    { title: "Video Editor", image: "/dolan-abb0849dca439bdcdc477b1f77ab9a68.jpg" },
    { title: "Musician", image: "/download.jpg" },
    { title: "Voiceover Artist", image: "/images (1).jpg" },
    { title: "Social Media Marketer", image: "/images (2).jpg" },
];

const CommunitySection = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-[1300px] mx-auto px-6">
                <header className="mb-14 text-center">
                    <h2 className="text-[32px] font-bold text-[#404145]">Join our growing freelance community</h2>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {communityMembers.map((member, idx) => (
                        <div
                            key={idx}
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className={`group relative aspect-square rounded-sm overflow-hidden cursor-pointer transition-all duration-300 ${hoveredIndex !== null && hoveredIndex !== idx ? 'grayscale-[0.2]' : 'opacity-100'
                                }`}
                        >
                            {member.image && (
                                <>
                                    <img
                                        src={member.image}
                                        alt={member.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-transparent" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                                    {/* Light Black Overlay for non-hovered items */}
                                    {hoveredIndex !== null && hoveredIndex !== idx && (
                                        <div className="absolute inset-0 bg-black/60 z-20 pointer-events-none transition-opacity duration-300" />
                                    )}
                                </>
                            )}

                            {!member.image && member.title !== "CTA" && (
                                <div className="absolute inset-0 bg-[#e4e5e7]" />
                            )}

                            <div className="absolute bottom-6 left-6 text-white text-left z-10 transition-transform duration-300 group-hover:-translate-y-1">
                                <p className="text-[16px] font-normal">I am</p>
                                <p className="text-[20px] font-extrabold leading-tight">a {member.title}</p>
                            </div>
                        </div>
                    ))}

                    <div
                        onMouseEnter={() => setHoveredIndex(7)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className={`group relative aspect-square flex flex-col items-center justify-center text-center p-8 bg-[#f5f5f5] rounded-sm transition-all duration-300 overflow-hidden`}
                    >
                        {/* Light Black Overlay for non-hovered CTA */}
                        {hoveredIndex !== null && hoveredIndex !== 7 && (
                            <div className="absolute inset-0 bg-black/60 z-20 pointer-events-none transition-opacity duration-300" />
                        )}
                        <div className="mb-6">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff4d4d">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </div>
                        <h3 className="text-[#404145] text-[28px] font-bold leading-tight mb-8">
                            What's<br />Your Skill?
                        </h3>
                        <button className="bg-[#1dbf73] hover:bg-[#19a463] text-white px-8 py-3 rounded font-bold text-[16px] transition-all">
                            Become a Seller
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CommunitySection;

import React from 'react';
import Link from 'next/link';
import type { GigCardProps } from '@/types';

const GigCard: React.FC<GigCardProps> = ({ gig }) => {
    return (
        <div className="group cursor-pointer flex flex-col h-[270px] overflow-hidden">
            {/* Gig Thumbnail */}
            <Link href={`/gigs/${gig.slug}`} className="relative aspect-[16/9] overflow-hidden rounded mb-0 block border border-[#efeff0]">
                {gig.isVideo ? (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                            <div className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg>
                            </div>
                        </div>
                        <img src={gig.sellerImage} alt="" className="w-full h-full object-cover blur-sm opacity-50" />
                    </div>
                ) : (
                    <img
                        src={gig.thumbnail}
                        alt={gig.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
                {/* Heart Icon */}
                <div className="absolute top-2 right-2">
                    <svg width="16" height="16" fill="rgba(0,0,0,0.4)" stroke="white" strokeWidth="1" viewBox="0 0 16 16"><path d="M14.325 2.00937C12.5188 0.490623 9.72813 0.718748 8 2.47812C6.27188 0.718748 3.48125 0.487498 1.675 2.00937C-0.674996 3.9875 -0.331246 7.2125 1.34375 8.92187L6.825 14.5062C7.1375 14.825 7.55625 15.0031 8 15.0031C8.44688 15.0031 8.8625 14.8281 9.175 14.5094L14.6563 8.925C16.3281 7.21562 16.6781 3.99062 14.325 2.00937ZM13.5875 7.86875L8.10625 13.4531C8.03125 13.5281 7.96875 13.5281 7.89375 13.4531L2.4125 7.86875C1.27188 6.70625 1.04063 4.50625 2.64063 3.15937C3.85625 2.1375 5.73125 2.29062 6.90625 3.4875L8 4.60312L9.09375 3.4875C10.275 2.28437 12.15 2.1375 13.3594 3.15625C14.9563 4.50312 14.7188 6.71562 13.5875 7.86875Z"></path></svg>
                </div>
            </Link>

            {/* Seller Line */}
            <div className="flex items-center justify-between gap-1.5 mt-[8px] overflow-hidden">
                <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-5 h-5 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 relative">
                        <img src={gig.sellerImage} alt="" className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-[#1dbf73] border border-white rounded-full"></div>
                    </div>
                    <span className="font-bold text-[12px] text-[#222325] truncate hover:underline">{gig.sellerName}</span>
                </div>
                {gig.badge && (
                    <span className="text-[12px] font-bold px-1.5 py-0.5 rounded bg-[#FFF2D4] text-[#815c1b] whitespace-nowrap">
                        {gig.badge}
                    </span>
                )}
            </div>

            {/* Gig Title */}
            <Link href={`/gigs/${gig.slug}`} className="mt-1 block">
                <p className="text-[#404145] text-[14px] leading-[18px] font-normal hover:underline line-clamp-2 min-h-[36px]">
                    {gig.title}
                </p>
            </Link>

            {/* Rating */}
            <div className="flex items-center gap-0.5 mt-1">
                <div className="flex items-center">
                    <svg width="12" height="12" viewBox="0 0 16 15" fill="#222325"><path d="M16 5.81285C16 5.98299 15.875 6.14367 15.75 6.26654L12.2596 9.61248L13.0865 14.3384C13.0962 14.4045 13.0962 14.4612 13.0962 14.5274C13.0962 14.7732 12.9808 15 12.7019 15C12.5673 15 12.4327 14.9527 12.3173 14.8866L8 12.656L3.68269 14.8866C3.55769 14.9527 3.43269 15 3.29808 15C3.01923 15 2.89423 14.7732 2.89423 14.5274C2.89423 14.4612 2.90385 14.4045 2.91346 14.3384L3.74038 9.61248L0.240385 6.26654C0.125 6.14367 0 5.98299 0 5.81285C0 5.5293 0.298077 5.41588 0.538462 5.37807L5.36539 4.68809L7.52885 0.387524C7.61539 0.207939 7.77885 0 8 0C8.22115 0 8.38462 0.207939 8.47115 0.387524L10.6346 4.68809L15.4615 5.37807C15.6923 5.41588 16 5.5293 16 5.81285Z"></path></svg>
                </div>
                <strong className="font-bold text-[12px] text-[#222325]">{gig.rating}</strong>
                <span className="text-[#62646a] text-[12px]">({gig.reviews})</span>
            </div>

            {/* Price */}
            <Link href={`/gigs/${gig.slug}`} className="mt-1 block hover:no-underline">
                <span className="text-[14px] font-bold text-[#222325]">
                    From&nbsp;<span>₹{gig.price.toLocaleString()}</span>
                </span>
            </Link>
        </div>
    );
};

export default GigCard;

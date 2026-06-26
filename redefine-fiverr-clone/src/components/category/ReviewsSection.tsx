"use client";

import React from 'react';

const reviews = [
    {
        name: 'portable_tenant',
        country: 'United States',
        flag: 'https://fiverr-dev-res.cloudinary.com/general_assets/flags/1f1fa-1f1f8.png',
        rating: 5,
        date: '1 week ago',
        text: "Super impressed with this gig. Awais boosted both my DR and DA using safe, genuine white-hat backlinks, and the increase matched the guarantee perfectly. Communication was clear, quick, and helpful from start to finish. The quality of the work was outstanding, and everything felt professional and transparent...",
        initial: 'p',
        bgColor: '#25A1B0',
        isRepeatClient: true,
        price: '₹9,200 - ₹18,400',
        duration: '1 weeks'
    },
    {
        name: 'aniyhcrooks',
        country: 'United States',
        flag: 'https://fiverr-dev-res.cloudinary.com/general_assets/flags/1f1fa-1f1f8.png',
        rating: 5,
        date: '1 month ago',
        text: 'Very smooth experience from start to finish. The work was delivered on time and my DR & DA increased as promised. Rankings also improved. The white-hat contextual backlinks were done properly. Happy with the service.',
        initial: 'a',
        bgColor: '#C14A83',
        isRepeatClient: true,
        price: '₹9,200 - ₹18,400',
        duration: '3 weeks'
    },
    {
        name: 'rajan_kochar',
        country: 'India',
        flag: 'https://fiverr-dev-res.cloudinary.com/general_assets/flags/1f1ee-1f1f3.png',
        rating: 5,
        date: '7 months ago',
        text: 'Excellent experience from start to finish. The DR boost was achieved within the stated timeframe, and the links used were stable and non-drop. I appreciated the clear updates along the way and the professional approach. Strong results and reliable work.',
        initial: 'r',
        bgColor: '#E37627',
        isRepeatClient: true,
        price: '₹4,500 - ₹9,200',
        duration: '2 weeks'
    }
];

const ReviewsSection = () => {
    return (
        <div className="mt-16 mb-20">
            <h2 className="text-[20px] font-bold text-[#404145] mb-8">What people loved about this freelancer</h2>

            <div className="flex flex-col gap-6">
                {reviews.map((review, i) => (
                    <div key={i} className="border border-[#e4e5e7] p-6 rounded-lg bg-white">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex gap-3">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[18px] flex-shrink-0"
                                    style={{ backgroundColor: review.bgColor }}
                                >
                                    {review.initial.toUpperCase()}
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-[14px] text-[#222325]">{review.name}</span>
                                        {review.isRepeatClient && (
                                            <div className="flex items-center gap-1 text-[12px] font-bold text-[#404145]">
                                                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 0a7 7 0 1 0 7 7 7.008 7.008 0 0 0-7-7Zm3.84 4.542-4.505 4.505-1.173-1.173a.81.81 0 1 0-1.144 1.144l1.745 1.745a.81.81 0 0 0 1.144 0l5.077-5.077a.81.81 0 0 0-1.144-1.144Z" fill="#404145" /></svg>
                                                Repeat Client
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <img src={review.flag} alt="" className="w-3.5 h-2.5 object-cover" />
                                        <span className="text-[12px] text-[#74767e]">{review.country}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                            <div className="flex">
                                {[...Array(5)].map((_, j) => (
                                    <svg key={j} width="12" height="12" viewBox="0 0 16 15" fill="#222325"><path d="M16 5.81285C16 5.98299 15.875 6.14367 15.75 6.26654L12.2596 9.61248L13.0865 14.3384C13.0962 14.4045 13.0962 14.4612 13.0962 14.5274C13.0962 14.7732 12.9808 15 12.7019 15C12.5673 15 12.4327 14.9527 12.3173 14.8866L8 12.656L3.68269 14.8866C3.55769 14.9527 3.43269 15 3.29808 15C3.01923 15 2.89423 14.7732 2.89423 14.5274C2.89423 14.4612 2.90385 14.4045 2.91346 14.3384L3.74038 9.61248L0.240385 6.26654C0.125 6.14367 0 5.98299 0 5.81285C0 5.5293 0.298077 5.41588 0.538462 5.37807L5.36539 4.68809L7.52885 0.387524C7.61539 0.207939 7.77885 0 8 0C8.22115 0 8.38462 0.207939 8.47115 0.387524L10.6346 4.68809L15.4615 5.37807C15.6923 5.41588 16 5.5293 16 5.81285Z"></path></svg>
                                ))}
                            </div>
                            <span className="font-bold text-[13px] text-[#222325]">5</span>
                            <span className="text-[13px] text-[#74767e] ml-1">{review.date}</span>
                        </div>

                        <p className="text-[15px] text-[#404145] leading-[24px] mb-4">
                            {review.text}
                            {review.text.length > 250 && <span className="text-[#222325] font-bold underline ml-1 cursor-pointer">See more</span>}
                        </p>

                        <div className="flex gap-8 mb-4">
                            <div>
                                <div className="text-[12px] font-bold text-[#404145] mb-1">{review.price}</div>
                                <div className="text-[12px] text-[#74767e]">Price</div>
                            </div>
                            <div className="border-l border-[#e4e5e7] pl-8">
                                <div className="text-[12px] font-bold text-[#404145] mb-1">{review.duration}</div>
                                <div className="text-[12px] text-[#74767e]">Duration</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-[13px] font-bold text-[#404145]">
                            <span>Helpful?</span>
                            <div className="flex items-center gap-1 cursor-pointer hover:underline">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.6 5.6h-3.5L9.8 2.8a1.75 1.75 0 0 0-3.15-1.05L3.85 5.6H0v7h3.85h.7h6.65a1.4 1.4 0 0 0 1.4-1.225l.7-5.25A1.4 1.4 0 0 0 12.6 5.6Z" fill="currentColor" /></svg>
                                Yes
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer hover:underline">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-180"><path d="M12.6 5.6h-3.5L9.8 2.8a1.75 1.75 0 0 0-3.15-1.05L3.85 5.6H0v7h3.85h.7h6.65a1.4 1.4 0 0 0 1.4-1.225l.7-5.25A1.4 1.4 0 0 0 12.6 5.6Z" fill="currentColor" /></svg>
                                No
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-8 px-6 py-2 border border-[#222325] rounded text-[16px] font-bold text-[#222325] hover:bg-gray-50">
                Show More Reviews
            </button>
        </div>
    );
};

export default ReviewsSection;

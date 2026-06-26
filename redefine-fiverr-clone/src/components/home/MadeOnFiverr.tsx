"use client";

import React from 'react';

const portfolioItems = [
    // Column 1
    [
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/be0e28849d80904c6ee0883922772390-1746699824/Mockup%20copy.jpg",
            title: "Packaging & Label Design",
            author: "gefenbd"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/ab4ff21f481dd694e39d66b620a9f940-1746012415/Wedding%20no%20word.png",
            title: "Illustration",
            author: "banbanns"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/2e972cf37a9f2667e4547aa2eba74af5-1745255512/Revision%202.png",
            title: "Illustration",
            author: "fahmin"
        }
        // {
        //     src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/b1128b17beff4e7dabfe8ba41b75fa41-1745559436/IMG_7140.jpeg",
        //     title: "Illustration",
        //     author: "tonymidi"
        // }
    ],
    // Column 2
    [
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/25adaa30a6cf3529ba5de4933a243b52-1746588578/mockup1.jpg",
            title: "Logo Design",
            author: "romisriyoool"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/c27fb2b6817a699bfdc316ad342c6449-1745672501/1.jpeg",
            title: "Architecture & Interior Design",
            author: "johnbouquets"
        },
        // {
        //     src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/2e972cf37a9f2667e4547aa2eba74af5-1745255512/Revision%202.png",
        //     title: "Illustration",
        //     author: "fahmin"
        // }
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/b1128b17beff4e7dabfe8ba41b75fa41-1745559436/IMG_7140.jpeg",
            title: "Illustration",
            author: "tonymidi"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/d1a6f869830256edfbd3d2c7b887659b-1745375528/JAKEREID687.jpg",
            title: "Illustration",
            author: "treskiddos"
        }
    ],
    // Column 3
    [
                {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/b0c67b92a7ef697eada4b00e81cee4b8-1746608364/GIG%20review.png",
            title: "Logo Design",
            author: "aswar_ramadhan"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/4001dc6d3bc448b2ebdaadd233dc9f6e-1746265210/LISA%20HILDEBRANT_INTERIOR_LIVING_HR_FINAL.jpg",
            title: "Architecture & Interior Design",
            author: "maheshdr"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/54d91985a7123ba4fdfff8e502453871-1745328656/tupp.png",
            title: "Packaging & Label Design",
            author: "aqproduction"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/8e573c38c01f1c92dbd16a7c499af099-1746456412/F_1.jpg",
            title: "Architecture & Interior Design",
            author: "aylarabdiyeva"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/1b69d4df816b3e926c8ea2487c4541ba-1745023698/App%20mockup.png",
            title: "App Design",
            author: "uisoft"
        }
    ],
    // Column 4
    [
                {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/eeae474aac512018f2c9ac92d1b2eaa8-1746453927/EAC3AAD8-E0A3-4CB3-87B6-78A947F6B80C.jpeg",
            title: "Illustration",
            author: "syabronadya"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/e68f7f0b882cf2e2c0bd663f5842c669-1745844454/2025-04-28%20QY%20Fotis%20Gaze%205%20view%20IN_V04_FIX1.jpg",
            title: "Architecture & Interior Design",
            author: "quynhnguyen639"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/c27fb2b6817a699bfdc316ad342c6449-1745672501/1.jpeg",
            title: "Architecture & Interior Design",
            author: "johnbouquets"
        },
        {
            src: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_delivery_web_tile/v1/attachments/delivery/asset/b7a1a137b6dd1a3e215ce411cb2d08d2-1744832440/Autometera%20logo%20version%207-01.jpg",
            title: "Logo Design",
            author: "sadique08"
        }
    ]
];

const MadeOnFiverr = () => {
    return (
        <section className="w-full bg-white pt-10 pb-20">
            <div className="mx-auto max-w-[1400px] px-6">
                <h2 className="mb-10 text-[32px] font-bold text-[#404145]">
                    Made on RealEstate Club
                </h2>

                <div className="flex flex-row gap-5">
                    {portfolioItems.map((column, colIndex) => (
                        <div key={colIndex} className="flex flex-col gap-5 flex-1">
                            {column.map((item, itemIndex) => (
                                <div
                                    key={itemIndex}
                                    className="group relative overflow-hidden rounded-[12px] bg-[#f5f5f5] cursor-pointer"
                                    style={{
                                        breakInside: 'avoid',
                                        marginBottom: '0px'
                                    }}
                                >
                                    <img
                                        src={item.src}
                                        alt={item.title}
                                        loading="lazy"
                                        className="w-full h-auto block object-cover transition-all duration-300"
                                    />

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-gray-300 border border-white/20"></div>
                                            <div className="text-white overflow-hidden">
                                                <p className="text-[14px] font-semibold truncate">
                                                    Featured in: {item.title}
                                                </p>
                                                <p className="text-[12px]">
                                                    by: <span className="font-semibold hover:underline">{item.author}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Icons */}
                                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                        <button className="h-[34px] w-[34px] rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-white text-gray-800 transition-colors">
                                            <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14.325 2.00937C12.5188 0.490623 9.72813 0.718748 8 2.47812C6.27188 0.718748 3.48125 0.487498 1.675 2.00937C-0.674996 3.9875 -0.331246 7.2125 1.34375 8.92187L6.825 14.5062C7.1375 14.825 7.55625 15.0031 8 15.0031C8.44688 15.0031 8.8625 14.8281 9.175 14.5094L14.6563 8.925C16.3281 7.21562 16.6781 3.99062 14.325 2.00937ZM13.5875 7.86875L8.10625 13.4531C8.03125 13.5281 7.96875 13.5281 7.89375 13.4531L2.4125 7.86875C1.27188 6.70625 1.04063 4.50625 2.64063 3.15937C3.85625 2.1375 5.73125 2.29062 6.90625 3.4875L8 4.60312L9.09375 3.4875C10.275 2.28437 12.15 2.1375 13.3594 3.15625C14.9563 4.50312 14.7188 6.71562 13.5875 7.86875Z"></path></svg>
                                        </button>
                                        <button className="h-[34px] w-[34px] rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-white text-gray-800 transition-colors">
                                            <svg width="16" height="16" viewBox="0 0 16 4" xmlns="http://www.w3.org/2000/svg"><circle cx="2" cy="2" r="2"></circle><circle cx="8" cy="2" r="2"></circle><circle cx="14" cy="2" r="2"></circle></svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MadeOnFiverr;


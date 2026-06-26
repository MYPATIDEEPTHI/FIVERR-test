"use client";

import React from 'react';

const trustedServices = [
    {
        title: "3D Industrial Design",
        icon: "/3D-Industrial-Design_2x.webp"
    },
    {
        title: "E-commerce Website Development",
        icon: "/E-commerce-Website-Development_2x.webp"
    },
    {
        title: "Email Marketing",
        icon: "/Email-Marketing_2x.webp"
    },
    {
        title: "Press Releases",
        icon: "/Press-Releases_2x.webp"
    },
    {
        title: "Logo Design",
        icon: "/Logo-Design_2x.webp"
    }
];

const featureList = [
    {
        icon: "/download (9).svg",
        text: "Access a pool of top talent across 700 categories"
    },
    {
        icon: "/download (10).svg",
        text: "Enjoy a simple, easy-to-use matching experience"
    },
    {
        icon: "/download (11).svg",
        text: "Get quality work done quickly and within budget"
    },
    {
        icon: "/happy.b67d619.svg",
        text: "Only pay when you're happy"
    }
];

const FiverrTrustedServices = () => {
    return (
        <section className="w-full bg-white">
            <div className="mx-auto max-w-[1400px] px-6 py-8">
                {/* Trusted Services Header */}
                <h2 className="mb-10 text-3xl font-regular text-[#404145]">
                    Vontélle's trusted services
                </h2>

                {/* Services Grid */}
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
                    {trustedServices.map((service, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center p-8 text-center border border-[#e4e5e7] rounded-2xl bg-white shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer min-h-[220px]"
                        >
                            <div className="mb-6 h-16 w-16">
                                <img src={service.icon} alt={service.title} loading="lazy" className="h-full w-full object-contain" />
                            </div>
                            <h3 className="text-[16px] font-bold text-[#222325] leading-tight max-w-[160px]">
                                {service.title}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* Features Header */}
                <h2 className="mb-12 text-4xl py-8 font-normal text-[#404145]">
                    Make it all happen with freelancers
                </h2>

                {/* Features Grid */}
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 mb-10">
                    {featureList.map((item, index) => (
                        <div key={index} className="space-y-6">
                            <div className="h-16 w-16 flex items-center">
                                <img src={item.icon} alt="" loading="lazy" className="h-full w-full object-contain" />
                            </div>
                            <p className="text-[18px] leading-relaxed text-[#62646a] max-w-[280px]">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Join Now Button */}
                <div className="flex justify-center">
                    <button className="bg-[#222325] text-white font-bold py-2.5 px-6 rounded-lg hover:bg-black transition-colors text-base active:scale-95 transition-transform">
                        Join now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FiverrTrustedServices;


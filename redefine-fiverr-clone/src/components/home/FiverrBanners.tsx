"use client";

import React, { useRef, useEffect, useState } from 'react';

const FiverrBanners = () => {
    const [isInView, setIsInView] = useState(false);
    const bannerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (bannerRef.current) {
            observer.observe(bannerRef.current);
        }

        return () => observer.disconnect();
    }, []);
    return (
        <section className="w-full bg-white" ref={bannerRef}>
            <div className="mx-auto max-w-[1400px] px-6 space-y-8">
                {/* Vibe Coding Banner */}
                <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#d46d84] to-[#a34b5f] text-white">
                    <div className="flex flex-col items-center justify-between p-12 md:flex-row md:p-20">
                        <div className="z-10 max-w-[500px] space-y-6">
                            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
                                Need help with Vibe <br /> coding?
                            </h2>
                            <p className="text-lg opacity-90">
                                Get matched with the right expert to keep building and marketing your project
                            </p>
                            <button className="rounded-lg bg-white px-8 py-3 font-bold text-[#a34b5f] transition-all hover:bg-gray-100 active:scale-95">
                                Find an expert
                            </button>
                        </div>

                        <div className="relative mt-12 md:mt-0">
                            {/* Interactive UI Display */}
                            <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl">
                                {isInView && (
                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="h-full w-full max-w-[600px] scale-110"
                                    >
                                        <source src="/Vibe coding marketing banner loop.mp4" type="video/mp4" />
                                    </video>
                                )}
                            </div>


                        </div>
                    </div>
                </div>

                {/* RealEstate Club Pro Banner */}
                <div className="relative mx-auto overflow-hidden rounded-[32px] bg-[#f5f5ed] text-[#222325]">
                    <div className="flex flex-col items-center justify-between p-12 md:flex-row md:p-20">
                        <div className="max-w-[500px] space-y-8">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl font-black italic tracking-tighter">RealEstate Club.</span>
                            </div>
                            <h2 className="text-4xl font-normal leading-tight md:text-5xl">
                                High-quality work, <br />
                                or your <span className="font-bold">money back</span>
                            </h2>
                            <p className="text-lg opacity-80">
                                On RealEstate Club Pro, you can bring your vision to life risk-free. Every project with vetted Pro freelancers is backed by our money-back guarantee, so you can accomplish any high-stakes project with total confidence.
                            </p>
                            <button className="rounded-lg bg-[#222325] px-8 py-3 font-bold text-white transition-all hover:bg-black active:scale-95">
                                Try now
                            </button>
                        </div>

                        <div className="mt-12 md:mt-0">
                            <div className="overflow-hidden rounded-2xl shadow-xl">
                                {isInView && (
                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="h-full w-full max-w-[600px]"
                                    >
                                        <source src="/lohp_pro_banner.mp4" type="video/mp4" />
                                    </video>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FiverrBanners;

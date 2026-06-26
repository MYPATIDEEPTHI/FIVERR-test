import React from 'react';

const HeroSection = () => {
    return (
        <section className="relative h-[600px] w-full overflow-hidden">
            <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
                <source src="/cover_video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-white text-[48px] md:text-[64px] font-bold mb-4 drop-shadow-lg">Work Your Way</h1>
                <p className="text-white text-[18px] md:text-[24px] font-medium mb-8 drop-shadow-md">You bring the skill. We'll make earning easy.</p>
                <button className="bg-[#1dbf73] hover:bg-[#19a463] text-white px-8 py-3.5 rounded font-bold text-[18px] transition-all transform hover:scale-105">
                    Become a Seller
                </button>
            </div>

            {/* Stats Bar */}
            <div className="absolute bottom-0 w-full bg-white/40 py-6 border-t border-white/20">
                <div className="max-w-[1400px] mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
                        {/* Stat 1 */}
                        <div className="flex flex-col items-center">
                            <p className="text-[18px] font-medium mb-1 drop-shadow-md">A Gig is Bought Every</p>
                            <p className="text-[48px] font-bold leading-none drop-shadow-md">4 SEC</p>
                        </div>
                        {/* Stat 2 */}
                        <div className="flex flex-col items-center pt-4 md:pt-0">
                            <p className="text-[18px] font-medium mb-1 drop-shadow-md">Transactions</p>
                            <p className="text-[48px] font-bold leading-none drop-shadow-md">50M+</p>
                        </div>
                        {/* Stat 3 */}
                        <div className="flex flex-col items-center pt-4 md:pt-0">
                            <p className="text-[18px] font-medium mb-1 drop-shadow-md">Price Range</p>
                            <p className="text-[48px] font-bold leading-none drop-shadow-md">$5 - $10,000</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

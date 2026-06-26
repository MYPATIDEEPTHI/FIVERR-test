import React from 'react';

const HowItWorksSection = () => {
    return (
        <section className="py-10 bg-[#f5f5f5] border-t border-gray-100">
            <div className="max-w-[1300px] mx-auto px-6">
                <header className="mb-10 text-center">
                    <h2 className="text-[32px] font-bold text-[#404145]">How it works</h2>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {/* Step 1 */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 h-[80px] flex items-center justify-center">
                            <img src="/download (6).svg" alt="Create a Gig" className="w-[64px] h-[64px] object-contain" />
                        </div>
                        <h3 className="text-[20px] font-bold text-[#404145] mb-4">1. Create a Gig</h3>
                        <p className="text-[#62646a] text-[16px] leading-[24px]">
                            Sign up for free, set up your Gig, and offer your work to our global audience.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 h-[80px] flex items-center justify-center">
                            <img src="/download (11).svg" alt="Deliver great work" className="w-[64px] h-[64px] object-contain" />
                        </div>
                        <h3 className="text-[20px] font-bold text-[#404145] mb-4">2. Deliver great work</h3>
                        <p className="text-[#62646a] text-[16px] leading-[24px]">
                            Get notified when you get an order and use our system to discuss details with customers.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 h-[80px] flex items-center justify-center">
                            <img src="/download (10).svg" alt="Get paid" className="w-[64px] h-[64px] object-contain" />
                        </div>
                        <h3 className="text-[20px] font-bold text-[#404145] mb-4">3. Get paid</h3>
                        <p className="text-[#62646a] text-[16px] leading-[24px]">
                            Get paid on time, every time. Payment is available for withdrawal as soon as it clears.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;

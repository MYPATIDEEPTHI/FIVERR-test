import React from 'react';

const BuyerStoriesSection = () => {
    return (
        <section className="bg-white pb-20">
            <div className="max-w-[1300px] mx-auto">
                <header className="mb-12 text-center">
                    <h2 className="text-[32px] font-bold text-[#404145]">Buyer stories</h2>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {/* 1. Jennifer Image */}
                    <div className="aspect-square relative group">
                        <img
                            src="/gore-1f4172b427d8f9e235315a4bef0005ba.jpg"
                            alt="Jennifer Gore"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>

                    {/* 2. Jennifer Quote */}
                    <div className="aspect-square bg-[#f5f5f5] flex flex-col justify-center px-8 relative border-b border-gray-100 lg:border-none">
                        {/* Arrow Left */}
                        <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-r-[12px] border-r-[#f5f5f5] border-b-[12px] border-b-transparent hidden lg:block z-10 transition-all opacity-100"></div>
                        <blockquote className="text-[#62646a] text-[18px] italic leading-[26px] mb-6" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                            "People love our logo, and we love RealEstate Club."
                        </blockquote>
                        <div className="text-[#404145] text-[16px] font-semibold">Jennifer Gore, CEO of Weleet</div>
                    </div>

                    {/* 3. Adam Image */}
                    <div className="aspect-square relative group">
                        <img
                            src="/mashal-33f872c49bcda0de9f8885221576da31.jpg"
                            alt="Adam Mashaal"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>

                    {/* 4. Adam Quote */}
                    <div className="aspect-square bg-[#f5f5f5] flex flex-col justify-center px-8 relative border-b border-gray-100 lg:border-none">
                        {/* Arrow Left */}
                        <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-r-[12px] border-r-[#f5f5f5] border-b-[12px] border-b-transparent hidden lg:block z-10"></div>
                        <blockquote className="text-[#62646a] text-[18px] italic leading-[26px] mb-6" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                            "RealEstate Club is an amazing resource for anyone in the startup space."
                        </blockquote>
                        <div className="text-[#404145] text-[16px] font-semibold">Adam Mashaal, CEO of Mashfeed</div>
                    </div>

                    {/* 5. Christopher Quote */}
                    <div className="aspect-square bg-[#f5f5f5] flex flex-col justify-center px-8 relative border-b border-gray-100 lg:border-none">
                        {/* Arrow Right */}
                        <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-l-[12px] border-l-[#f5f5f5] border-b-[12px] border-b-transparent hidden lg:block z-10"></div>
                        <blockquote className="text-[#62646a] text-[18px] italic leading-[26px] mb-6" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                            "There is no way I could have produced anything without RealEstate Club."
                        </blockquote>
                        <div className="text-[#404145] text-[16px] font-semibold">Christopher Sunami, Music Producer</div>
                    </div>

                    {/* 6. Christopher Image */}
                    <div className="aspect-square relative group">
                        <img
                            src="/sunami-267bb7f3aef30a93da28c53c9b1e360d.jpg"
                            alt="Christopher Sunami"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>

                    {/* 7. Cristina Quote */}
                    <div className="aspect-square bg-[#f5f5f5] flex flex-col justify-center px-8 relative border-b border-gray-100 lg:border-none">
                        {/* Arrow Right */}
                        <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-l-[12px] border-l-[#f5f5f5] border-b-[12px] border-b-transparent hidden lg:block z-10 transition-all"></div>
                        <blockquote className="text-[#62646a] text-[18px] italic leading-[26px] mb-6" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                            "RealEstate Club enables me to quickly, efficiently and cost-effectively get things done."
                        </blockquote>
                        <div className="text-[#404145] text-[16px] font-semibold">Cristina Dolan, Entrepreneur</div>
                    </div>

                    {/* 8. Cristina Image */}
                    <div className="aspect-square relative group">
                        <img
                            src="/dolan-abb0849dca439bdcdc477b1f77ab9a68.jpg"
                            alt="Cristina Dolan"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BuyerStoriesSection;

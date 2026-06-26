import React from 'react';

const CategoryHero: React.FC = () => {
    return (
        <div className="mb-10">
            <h1 className="text-3xl font-bold text-[#404145] mb-4">
                Search Engine Optimization (SEO)
            </h1>
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                <p className="text-lg text-[#62646a]">
                    Rank high in search engines and get more visitors with SEO.
                </p>
                <button className="flex items-center gap-2 text-black font-semibold hover:underline">
                    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 100 16A8 8 0 008 0zM7 4.5l4.5 3.5L7 11.5V4.5z"></path></svg>
                    How RealEstate Club Works
                </button>
            </div>

            <div className="flex items-center gap-10 bg-[#fafafa] border border-gray-200 rounded-lg py-4 px-6">
                <div className="flex items-center gap-3">
                    <div className="flex gap-0.5 pt-[2px]">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} width="16" height="16" fill="#222325" viewBox="0 0 16 16">
                                <path d="M6.693 1.589c.544-1.068 2.07-1.068 2.615 0l1.561 3.064 3.394.54c1.183.189 1.654 1.638.808 2.486l-2.43 2.436.536 3.4c.186 1.184-1.048 2.08-2.115 1.536L8 13.49l-3.061 1.56c-1.068.543-2.302-.352-2.115-1.536l.535-3.4L.93 7.678c-.845-.847-.374-2.296.809-2.485l3.394-.54z" />
                            </svg>
                        ))}
                    </div>
                    <p className="font-bold text-[#222325] text-[16px]">4.9/5</p>
                </div>

                <div className="w-[1px] h-8 bg-[#e4e5e7]"></div>

                <p className="text-[#222325] text-[16px] flex items-center gap-1.5 font-normal">
                    Average rating based on approx. 1.1M reviews in this category
                    <svg width="18" height="18" fill="none" viewBox="0 0 16 16">
                        <path stroke="#404145" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 11.038h.006M6.65 6.313a1.35 1.35 0 1 1 2.486.729C8.733 7.669 8 8.267 8 9.012M14.75 8a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0" />
                    </svg>
                </p>
            </div>
        </div>
    );
};

export default CategoryHero;

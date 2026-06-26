import React from 'react';
import type { SEOTipsProps } from '@/types';

const SEOTips: React.FC<SEOTipsProps> = ({ tips }) => {
    return (
        <section className="mb-10 pt-10 border-t border-gray-100">
            <h4 className="text-[28px] font-bold text-[#404145] mb-10 tracking-tight">
                Search Engine Optimization (SEO) tips from top-tier talent
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tips.map((item, idx) => (
                    <div key={idx} className="border border-[#e4e5e7] rounded-lg p-5 flex flex-col justify-between hover:shadow-sm transition-shadow bg-white">
                        <p className="text-[#404145] text-[15px] italic font-normal leading-[1.5] mb-4">
                            {item.tip}
                        </p>
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0">
                                <img src={item.avatar} alt={item.seller} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-bold text-[13px] text-[#404145] hover:underline cursor-pointer">
                                {item.seller}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SEOTips;

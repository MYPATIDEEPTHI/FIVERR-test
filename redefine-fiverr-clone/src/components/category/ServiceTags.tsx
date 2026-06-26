import React from 'react';
import Link from 'next/link';
import type { ServiceTagsProps } from "@/types";

const ServiceTags: React.FC<ServiceTagsProps> = ({ title, items }) => {
    return (
        <section className="mb-10 pt-10 border-t border-gray-100">
            <h4 className="text-[28px] font-bold text-[#404145] mb-10 tracking-tight text-center">
                {title}
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
                {items.map((item) => (
                    <Link
                        key={item}
                        href="#"
                        className="bg-[#efeff0] hover:bg-[#e4e5e7] text-[#62646a] font-bold text-[14px] px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                    >
                        {item}
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default ServiceTags;

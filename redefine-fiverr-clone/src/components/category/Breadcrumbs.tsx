import React from 'react';
import Link from 'next/link';

const Breadcrumbs: React.FC = () => {
    return (
        <ol className="flex items-center gap-2 mb-8 text-[14px]">
            <li className="flex items-center">
                <Link href="/?source=breadcrumbs" className="text-[#74767e] hover:bg-black/5 p-1 rounded transition-colors flex items-center justify-center h-6 w-6">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="m1.25 6.798 5.907-4.725a1.35 1.35 0 0 1 1.686 0l5.907 4.725M2.6 5.786v7.087c0 .746.604 1.35 1.35 1.35h8.1a1.35 1.35 0 0 0 1.35-1.35V5.786M8 9.468v1.717" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                </Link>
            </li>
            <li className="text-[#c5c6c9] leading-none">/</li>
            <li className="flex items-center">
                <Link href="/categories/online-marketing?source=breadcrumbs" className="font-bold text-[#62646a] hover:text-[#222325] hover:underline transition-all">
                    Digital Marketing
                </Link>
            </li>
        </ol>
    );
};

export default Breadcrumbs;

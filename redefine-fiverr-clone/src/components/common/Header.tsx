"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useScrollDirection } from '@/lib/hooks';
import { usePathname, useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/routes';
import AuthModal from './AuthModal';
import SearchModal from './SearchModal';
import { useAuth } from '@/components/providers/AuthProvider';
import { signOutUser } from '@/lib/firebase/auth';
import type { HeaderProps } from "@/types";

const Header: React.FC<HeaderProps> = ({ links, hideCategories = false, isSticky = true }) => {
    const { isAtTop } = useScrollDirection();
    const pathname = usePathname();
    const router = useRouter();
    const isHomePage = pathname === '/';
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const { authenticated, loading: authLoading } = useAuth();

    const showDynamicContent = !isHomePage || !isAtTop;

    const handleSignOut = async () => {
        await signOutUser();
    };

    return (
        <>
            <header
                className={`${isSticky ? 'sticky top-0' : 'relative'} z-50 w-full bg-white shadow-sm transition-all duration-300`}
            >
                {/* Top Row: Logo, Search, Navigation */}
                <div className="border-b border-gray-200">
                    <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 gap-6">
                        {/* Left: Logo */}
                        <div className="flex items-center gap-6 flex-shrink-0">
                            <Link href="/" className="flex items-center transition-opacity hover:opacity-80">
                                <span className="text-[26px] font-bold tracking-tight text-[#404145]">
                                    RealEstate Club<span className="text-[#1dbf73]">.</span>
                                </span>
                            </Link>
                        </div>

                        {/* Center: Search Bar (Conditionally visible) */}
                        <div className={`flex-1 max-w-[600px] hidden md:flex h-11 border border-gray-300 rounded overflow-hidden transition-all duration-300 ${showDynamicContent ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                            <input
                                type="search"
                                placeholder="What service are you looking for today?"
                                className="flex-1 px-4 outline-none text-[#404145] text-[16px] placeholder:text-[#95979d] cursor-pointer"
                                onClick={() => setIsSearchModalOpen(true)}
                                readOnly
                            />
                            <button className="bg-[#222325] px-4 flex items-center justify-center hover:bg-black" onClick={() => setIsSearchModalOpen(true)}>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                                    <path d="m15.89 14.653-3.793-3.794a.37.37 0 0 0-.266-.109h-.412A6.499 6.499 0 0 0 6.5 0C2.91 0 0 2.91 0 6.5a6.499 6.499 0 0 0 10.75 4.919v.412c0 .1.04.194.11.266l3.793 3.794a.375.375 0 0 0 .531 0l.707-.707a.375.375 0 0 0 0-.53ZM6.5 11.5c-2.763 0-5-2.238-5-5 0-2.763 2.237-5 5-5 2.762 0 5 2.237 5 5 0 2.762-2.238 5-5 5Z"></path>
                                </svg>
                            </button>
                        </div>

                        {/* Right: Detailed Navigation */}
                        <nav className="flex-shrink-0">
                            <ul className="flex items-center gap-6">
                                <li className="hidden lg:block">
                                    <a href="#" className="group flex items-center gap-1 text-[16px] font-semibold text-[#62646a] hover:text-[#1dbf73] transition-colors">
                                        RealEstate Club Pro
                                        <svg width="10" height="7" viewBox="0 0 14 9" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="opacity-70 transition-transform group-hover:translate-y-0.5">
                                            <path d="M.19 1.272.81.653a.375.375 0 0 1 .53 0L7 6.3 12.66.653a.375.375 0 0 1 .53 0l.62.62a.375.375 0 0 1 0 .53L7.264 8.346a.375.375 0 0 1-.53 0L.19 1.802a.375.375 0 0 1 0-.53Z"></path>
                                        </svg>
                                    </a>
                                </li>
                                <li className="hidden lg:block">
                                    <a href="#" className="group flex items-center gap-1 text-[16px] font-semibold text-[#62646a] hover:text-[#1dbf73] transition-colors">
                                        Explore
                                        <svg width="10" height="7" viewBox="0 0 14 9" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="opacity-70 transition-transform group-hover:translate-y-0.5">
                                            <path d="M.19 1.272.81.653a.375.375 0 0 1 .53 0L7 6.3 12.66.653a.375.375 0 0 1 .53 0l.62.62a.375.375 0 0 1 0 .53L7.264 8.346a.375.375 0 0 1-.53 0L.19 1.802a.375.375 0 0 1 0-.53Z"></path>
                                        </svg>
                                    </a>
                                </li>
                                <li className="hidden sm:block">
                                    <a href="#" className="flex items-center gap-1.5 text-[16px] font-semibold text-[#62646a] hover:text-[#1dbf73] transition-colors">
                                        <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="opacity-60">
                                            <path d="M9 1C4.58875 1 1 4.58875 1 9C1 13.4113 4.58875 17 9 17C13.4113 17 17 13.4113 17 9C17 4.58875 13.4113 1 9 1ZM8.53125 4.92676C7.81812 4.89612 7.11218 4.7959 6.43811 4.63293C6.54578 4.37781 6.6626 4.13281 6.78857 3.90063C7.30542 2.94824 7.93994 2.27991 8.53125 2.03784V4.92676ZM8.53125 5.86499V8.53125H5.60339C5.64465 7.4906 5.82202 6.45752 6.11536 5.51782C6.8927 5.71362 7.70874 5.83215 8.53125 5.86499ZM8.53125 9.46875V12.135C7.70874 12.1678 6.8927 12.2864 6.11536 12.4822C5.82202 11.5425 5.64465 10.5094 5.60339 9.46875H8.53125ZM8.53125 13.0732V15.9622C7.93994 15.7201 7.30542 15.0518 6.78857 14.0994C6.6626 13.8672 6.54578 13.6222 6.43811 13.3671C7.11218 13.2041 7.81799 13.1039 8.53125 13.0732ZM9.46875 13.0732C10.1819 13.1039 10.8878 13.2041 11.5619 13.3671C11.4542 13.6222 11.3374 13.8672 11.2114 14.0994C10.6946 15.0518 10.0601 15.7201 9.46875 15.9622V13.0732ZM9.46875 12.135V9.46875H12.3966C12.3553 10.5094 12.178 11.5425 11.8846 12.4822C11.1073 12.2864 10.2913 12.1678 9.46875 12.135ZM9.46875 8.53125V5.86499C10.2913 5.83215 11.1073 5.71362 11.8846 5.51782C12.178 6.45752 12.3553 7.4906 12.3966 8.53125H9.46875ZM9.46875 4.92676V2.03784C10.0601 2.27991 10.6946 2.94824 11.2114 3.90063C11.3374 4.13281 11.4542 4.37781 11.5619 4.63293C10.8878 4.7959 10.1819 4.89612 9.46875 4.92676ZM12.0354 3.45349C11.8007 3.02087 11.5457 2.63953 11.2769 2.31421C12.2141 2.63428 13.0631 3.14636 13.7771 3.8031C13.3699 4.02124 12.931 4.21069 12.4694 4.36902C12.3384 4.0509 12.1936 3.74487 12.0354 3.45349ZM5.9646 3.45349C5.8064 3.74487 5.66162 4.0509 5.53064 4.36902C5.06897 4.21069 4.63013 4.02112 4.2229 3.8031C4.93689 3.14636 5.78589 2.63428 6.72314 2.31421C6.45435 2.63953 6.19946 3.02075 5.9646 3.45349ZM5.2135 5.25012C4.89355 6.27368 4.70544 7.38953 4.66492 8.53125H1.95349C2.05383 7.00769 2.63892 5.61438 3.5564 4.50525C4.06555 4.79724 4.62317 5.047 5.2135 5.25012ZM4.66492 9.46875C4.70544 10.6106 4.89355 11.7263 5.2135 12.7499C4.62317 12.953 4.06555 13.2028 3.5564 13.4948C2.63892 12.3856 2.05383 10.9923 1.95349 9.46875H4.66492ZM5.53064 13.631ZM12.0354 14.5465ZM12.7865 12.7499C13.1064 11.7263 13.2946 10.6105 13.3351 9.46875H16.0465C15.9462 10.9923 15.3611 12.3856 14.4436 13.4948C13.9344 13.2028 13.3768 12.953 12.7865 12.7499ZM13.3351 8.53125ZM11.2769 15.6858ZM11.5457 15.3605ZM12.0354 14.5465ZM5.9646 14.5465ZM6.72314 15.6858ZM4.22302 14.1969ZM5.53064 13.631ZM12.7865 5.25012ZM16.0465 8.53125h-2.711z" />
                                        </svg>
                                        EN
                                    </a>
                                </li>
                                <li className="hidden sm:block">
                                    <Link href="/become-a-seller" className="text-[16px] leading-[16px] font-medium text-[#74767e] hover:text-[#1dbf73] transition-colors font-['Macan','Helvetica_Neue','Helvetica','sans-serif']">Become a Seller</Link>
                                </li>
                                <li>
                                    {authenticated ? (
                                        <button
                                            type="button"
                                            onClick={handleSignOut}
                                            className="text-[16px] font-semibold text-[#62646a] hover:text-[#1dbf73] transition-colors"
                                        >
                                            Sign out
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setIsAuthModalOpen(true)}
                                            disabled={authLoading}
                                            className="text-[16px] font-semibold text-[#62646a] hover:text-[#1dbf73] transition-colors disabled:opacity-60"
                                        >
                                            Sign in
                                        </button>
                                    )}
                                </li>
                                {!authenticated && (
                                    <li>
                                        <button
                                            type="button"
                                            onClick={() => setIsAuthModalOpen(true)}
                                            disabled={authLoading}
                                            className="rounded border border-[#222325] px-5 py-2 text-[16px] font-bold text-[#222325] hover:bg-[#1dbf73] hover:text-white hover:border-[#1dbf73] transition-all disabled:opacity-60"
                                        >
                                            Join
                                        </button>
                                    </li>
                                )}
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Bottom Row: Trending/Categories (Always Sticky once visible) */}
                {!hideCategories && (
                    <div className={`bg-white transition-all duration-300 ${showDynamicContent ? 'h-auto opacity-100 translate-y-0' : 'h-0 opacity-0 -translate-y-2 overflow-hidden'}`}>
                        <div className="mx-auto max-w-[1400px] px-6">
                            <div className="flex items-center justify-center py-3 overflow-x-auto scrollbar-hide">
                                <ul className="flex items-center gap-8 text-[16px] font-normal text-[#62646a]">
                                    {links.map((link) => (
                                        <li key={link} className="relative group">
                                            <a href="#" className="whitespace-nowrap hover:text-[#222325] py-2 transition-colors">
                                                {link}
                                            </a>
                                            <div className="absolute bottom-[-13px] left-0 h-0.5 w-0 bg-[#1dbf73] transition-all group-hover:w-full"></div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onSuccess={() => {
                    router.push(ROUTES.dashboard);
                    router.refresh();
                }}
            />

            <SearchModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
            />
        </>
    );
};

export default Header;

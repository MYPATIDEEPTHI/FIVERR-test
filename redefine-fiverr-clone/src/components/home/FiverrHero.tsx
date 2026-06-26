"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCategories } from "@/lib/data/categories-service";
import { getSubCategories } from "@/lib/data/sub-categories-service";
import AuthModal from "@/components/common/AuthModal";
import SearchModal from "@/components/common/SearchModal";

interface FiverrHeroProps {
  onCategorySelect?: (category: string) => void;
}

const Logo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
    <g fill="none" fillRule="evenodd">
      <path fill="#FF6154" d="M40 20c0 11.046-8.954 20-20 20S0 31.046 0 20 8.954 0 20 0s20 8.954 20 20"/>
      <path fill="#FFF" d="M22.667 20H17v-6h5.667a3 3 0 0 1 0 6m0-10H13v20h4v-6h5.667a7 7 0 1 0 0-14"/>
    </g>
  </svg>
);

const SubscribeButton = () => (
  <button className="flex items-center gap-1.5 h-10 px-4 border-2 border-gray-200 rounded-full text-sm font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 bg-white cursor-pointer whitespace-nowrap" suppressHydrationWarning>
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 20 20">
      <path stroke="#344054" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.667" d="m11.453 2.195 6.274 4.077c.221.144.332.216.412.313a.8.8 0 0 1 .158.289c.036.12.036.252.036.516v6.11c0 1.4 0 2.1-.272 2.635a2.5 2.5 0 0 1-1.093 1.092c-.535.273-1.235.273-2.635.273H5.667c-1.4 0-2.1 0-2.635-.273a2.5 2.5 0 0 1-1.093-1.092c-.272-.535-.272-1.235-.272-2.635V7.39c0-.264 0-.396.036-.516a.8.8 0 0 1 .157-.29c.08-.096.192-.168.413-.312l6.274-4.077m2.906 0c-.526-.342-.789-.513-1.072-.58a1.7 1.7 0 0 0-.762 0c-.283.067-.546.238-1.072.58m2.906 0 5.16 3.354c.574.372.86.559.96.795a.83.83 0 0 1 0 .645c-.1.237-.386.423-.96.796l-5.16 3.354c-.526.342-.789.513-1.072.58a1.7 1.7 0 0 1-.762 0c-.283-.067-.546-.238-1.072-.58l-5.16-3.354c-.574-.373-.86-.56-.96-.796a.83.83 0 0 1 0-.645c.1-.236.386-.423.96-.795l5.16-3.354m9.37 13.638-5.536-5m-4.762 0-5.536 5"/>
    </svg>
    Subscribe
  </button>
);

const FiverrHero: React.FC<FiverrHeroProps> = ({ onCategorySelect }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [subCategories, setSubCategories] = useState<any[]>([]);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const dbCategories = await getCategories();
        setCategories(dbCategories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchSubCategories = async () => {
      if (hoveredCategory) {
        setLoadingSubCategories(true);
        try {
          const slug = hoveredCategory
            .toLowerCase()
            .replace(/&/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
          const subs = await getSubCategories(slug);
          setSubCategories(subs);
        } catch (error) {
          console.error("Failed to fetch sub-categories:", error);
          setSubCategories([]);
        } finally {
          setLoadingSubCategories(false);
        }
      }
    };
    fetchSubCategories();
  }, [hoveredCategory]);

  const mobileNavItems = [
    { key: 'products', label: 'Best Products' },
    { key: 'launches', label: 'Launches' },
    { key: 'news', label: 'News' },
    { key: 'forums', label: 'Forums' },
    { key: 'advertise', label: 'Advertise' },
  ];

  return (
    <>
      <header className="bg-white border-b-2 border-gray-200 font-sans sticky top-0 z-20">

        {/* ── Mobile header (< md) ── */}
        <div className="flex md:hidden items-center justify-between px-4 py-3">
          {/* Hamburger */}
          <button
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col justify-center gap-[5px] w-8 h-8 bg-transparent border-none cursor-pointer p-1"
          >
            <span className={`block h-[2px] w-full bg-gray-700 rounded transition-all duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-[2px] w-full bg-gray-700 rounded transition-all duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-[2px] w-full bg-gray-700 rounded transition-all duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>

          {/* Logo */}
          <Link href="/" aria-label="Logo">
            <Logo />
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 h-9 px-3 border-2 border-gray-200 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-all bg-white cursor-pointer whitespace-nowrap" suppressHydrationWarning>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 20 20">
                <path stroke="#344054" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.667" d="m11.453 2.195 6.274 4.077c.221.144.332.216.412.313a.8.8 0 0 1 .158.289c.036.12.036.252.036.516v6.11c0 1.4 0 2.1-.272 2.635a2.5 2.5 0 0 1-1.093 1.092c-.535.273-1.235.273-2.635.273H5.667c-1.4 0-2.1 0-2.635-.273a2.5 2.5 0 0 1-1.093-1.092c-.272-.535-.272-1.235-.272-2.635V7.39c0-.264 0-.396.036-.516a.8.8 0 0 1 .157-.29c.08-.096.192-.168.413-.312l6.274-4.077m2.906 0c-.526-.342-.789-.513-1.072-.58a1.7 1.7 0 0 0-.762 0c-.283.067-.546.238-1.072.58m2.906 0 5.16 3.354c.574.372.86.559.96.795a.83.83 0 0 1 0 .645c-.1.237-.386.423-.96.796l-5.16 3.354c-.526.342-.789.513-1.072.58a1.7 1.7 0 0 1-.762 0c-.283-.067-.546-.238-1.072-.58l-5.16-3.354c-.574-.373-.86-.56-.96-.796a.83.83 0 0 1 0-.645c.1-.236.386-.423.96-.795l5.16-3.354m9.37 13.638-5.536-5m-4.762 0-5.536 5"/>
              </svg>
              Subscribe
            </button>
            <button
              className="flex items-center gap-1 h-9 px-3 rounded-full bg-[#ff6154] text-white text-xs font-semibold border-none cursor-pointer whitespace-nowrap hover:bg-[#e5524a] transition-colors"
              onClick={() => setIsAuthModalOpen(true)}
              suppressHydrationWarning
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 20 20">
                <g clipPath="url(#si-m)">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.667" d="M2.782 5.833a8.333 8.333 0 1 1 0 8.333M10 13.334 13.333 10m0 0L10 6.667M13.333 10H1.667"/>
                </g>
                <defs><clipPath id="si-m"><path fill="currentColor" d="M0 0h20v20H0z"/></clipPath></defs>
              </svg>
              Sign in
            </button>
          </div>
        </div>

        {/* ── Mobile menu drawer ── */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4">
            {/* Search */}
            <div className="relative flex items-center mt-3 mb-2">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 16 16">
                <path fill="#4B587C" d="M7 14c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7M7 2C4.243 2 2 4.243 2 7s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5m8.707 12.293L13.314 11.9a8 8 0 0 1-1.414 1.414l2.393 2.393a.997.997 0 0 0 1.414 0 1 1 0 0 0 0-1.414" opacity="0.5"/>
              </svg>
              <input
                readOnly
                type="text"
                placeholder="Search ( ctrl + k )"
                className="w-full bg-gray-100 border border-gray-200 rounded-full h-10 px-4 pl-9 text-sm text-gray-700 cursor-pointer outline-none placeholder:text-gray-400"
                onClick={() => { setIsSearchModalOpen(true); setMobileMenuOpen(false); }}
                suppressHydrationWarning
              />
            </div>

            {/* Nav items */}
            <ul className="list-none m-0 p-0">
              {mobileNavItems.map((item) => (
                <li key={item.key} className="border-b border-gray-100 last:border-0">
                  <button
                    className="w-full flex items-center justify-between py-3 text-sm font-semibold text-gray-700 bg-transparent border-none cursor-pointer text-left"
                    onClick={() => setMobileDropdown(mobileDropdown === item.key ? null : item.key)}
                  >
                    {item.label}
                    {item.key !== 'advertise' && (
                      <svg className={`w-4 h-4 stroke-gray-400 transition-transform duration-200 ${mobileDropdown === item.key ? 'rotate-180' : ''}`} viewBox="0 0 14 14" fill="none">
                        <path d="M3.5 6.25 7 9.75l3.5-3.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>

                  {/* Mobile sub-items for Best Products */}
                  {mobileDropdown === 'products' && item.key === 'products' && (
                    <div className="pb-3 pl-2 flex flex-col gap-1">
                      {loadingCategories ? (
                        <p className="text-xs text-gray-500 py-1">Loading categories...</p>
                      ) : (
                        categories.map((cat) => (
                          <button
                            key={cat.slug}
                            onClick={() => { onCategorySelect?.(cat.label); setMobileMenuOpen(false); }}
                            className="text-sm text-gray-600 py-1.5 text-left bg-transparent border-none cursor-pointer hover:text-[#ff6154]"
                          >
                            {cat.label}
                          </button>
                        ))
                      )}
                    </div>
                  )}

                  {mobileDropdown === 'launches' && item.key === 'launches' && (
                    <div className="pb-3 pl-2 flex flex-col gap-1">
                      {['Launch archive', 'Launch Guide'].map((l) => (
                        <button key={l} onClick={() => { onCategorySelect?.(l); setMobileMenuOpen(false); }} className="text-sm text-gray-600 py-1.5 text-left bg-transparent border-none cursor-pointer hover:text-[#ff6154]">{l}</button>
                      ))}
                    </div>
                  )}

                  {mobileDropdown === 'news' && item.key === 'news' && (
                    <div className="pb-3 pl-2 flex flex-col gap-1">
                      {['Newsletter', 'Stories', 'Changelog'].map((n) => (
                        <button key={n} onClick={() => { onCategorySelect?.(n); setMobileMenuOpen(false); }} className="text-sm text-gray-600 py-1.5 text-left bg-transparent border-none cursor-pointer hover:text-[#ff6154]">{n}</button>
                      ))}
                    </div>
                  )}

                  {mobileDropdown === 'forums' && item.key === 'forums' && (
                    <div className="pb-3 pl-2 flex flex-col gap-1">
                      {['Forums', 'Kitty Points Leaderboard', 'Streaks', 'Events'].map((f) => (
                        <button key={f} onClick={() => { onCategorySelect?.(f); setMobileMenuOpen(false); }} className="text-sm text-gray-600 py-1.5 text-left bg-transparent border-none cursor-pointer hover:text-[#ff6154]">{f}</button>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── Desktop header (≥ md) ── */}
        <div className="hidden md:grid max-w-[1400px] mx-auto grid-cols-[auto_1fr_auto] items-center gap-2 px-6 py-[18px]">

          {/* Left Section */}
          <div className="flex items-center gap-6">
            <Link href="/" aria-label="Product Hunt Logo">
              <Logo />
            </Link>

            <div className="relative flex items-center">
              <svg className="absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                <path fill="#4B587C" d="M7 14c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7M7 2C4.243 2 2 4.243 2 7s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5m8.707 12.293L13.314 11.9a8 8 0 0 1-1.414 1.414l2.393 2.393a.997.997 0 0 0 1.414 0 1 1 0 0 0 0-1.414" opacity="0.5"/>
              </svg>
              <input
                readOnly
                type="text"
                placeholder="Search ( ctrl + k )"
                title="Search"
                name="q"
                className="bg-gray-100 border border-gray-200 rounded-full h-10 px-4 pl-10 text-sm text-gray-700 cursor-pointer w-[216px] outline-none appearance-none placeholder:text-gray-400"
                onClick={() => setIsSearchModalOpen(true)}
                suppressHydrationWarning
              />
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Main Navigation">
            <ul className="flex items-center gap-7 list-none justify-center">
              <li
                className="relative"
                onMouseEnter={() => setOpenDropdown('products')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-[#ff6154] transition-colors duration-200 bg-transparent border-none cursor-pointer" suppressHydrationWarning>
                  Best Products
                  <svg className="w-[14px] h-[14px] stroke-gray-400 transition-colors duration-200 group-hover:stroke-[#ff6154]" viewBox="0 0 14 14" fill="none">
                    <path d="M3.5 6.25 7 9.75l3.5-3.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {openDropdown === 'products' && (
                  <div
                    className="absolute top-[calc(100%-4px)] left-0 bg-white rounded-xl shadow-lg p-3 min-w-[500px] opacity-100 pointer-events-auto transition-all duration-200 z-100 border border-gray-100"
                    onMouseEnter={() => setOpenDropdown('products')}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer" style={{background: 'linear-gradient(to right,rgba(255,232,230,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#ffe6e4'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 42 46" fill="none">
                          <path fill="#FF6154" d="M0 16.069v12.89c0 3.467 1.832 6.651 4.85 8.423l10.835 6.317c3.044 1.772 6.836 1.772 9.906 0l10.834-6.317a9.77 9.77 0 0 0 4.85-8.423V16.07c0-3.467-1.831-6.651-4.85-8.423L25.592 1.329c-3.044-1.772-6.837-1.772-9.906 0L4.85 7.646A9.77 9.77 0 0 0 0 16.069"/>
                          <path fill="#fff" d="M34.471 12.05c-2.085-2.293-7.732-1.312-13.781 2.057q-.515.287-1.034.598l-.153.091q-.244.146-.486.298a42.3 42.3 0 0 0-5.777 4.326q-.836.746-1.586 1.5a32 32 0 0 0-2.078 2.29c-3.3 4.032-4.535 7.828-2.769 9.768 1.755 1.93 6.03 1.54 10.947-.639.296-.131.243-.525-.077-.594-2.573-.555-4.603-2.391-5.234-4.73a6 6 0 0 1-.206-1.547v-.03c1.297 2.62 4.187 4.445 7.545 4.445 2.485 0 4.714-.999 6.229-2.578a37.5 37.5 0 0 0 4.73-4.376l.097-.11c3.938-4.393 5.544-8.667 3.633-10.77m-5.392 7.637a4.2 4.2 0 0 1-1.123 1.476c-.437-2.56-2.287-4.693-4.8-5.718a4.93 4.93 0 0 1 2.412-.633c1.208 0 2.359.46 3.096 1.351.844 1.016.949 2.347.415 3.524"/>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Orbit Awards</span>
                        <span className="text-xs text-gray-500 block mt-0.5">Awards powered by what reviewers actually say</span>
                        <div className="flex gap-3 mt-1">
                          <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('AI Workflow Automation'); }} className="text-xs font-medium text-[#ff6154] bg-transparent border-none cursor-pointer">AI Workflow Automation →</button>
                          <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('AI Dictation Apps'); }} className="text-xs font-medium text-[#ff6154] bg-transparent border-none cursor-pointer">AI Dictation Apps →</button>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-0 border-t border-gray-200 pt-3 mt-1">
                      <div className="w-[180px] border-r border-gray-200 pr-3 flex-shrink-0 flex flex-col gap-0.5">
                        {loadingCategories ? (
                          <p className="text-xs text-gray-500 px-2 py-1">Loading categories...</p>
                        ) : (
                          <>
                            {categories.map((category) => (
                              <button
                                key={category.slug}
                                onClick={() => onCategorySelect?.(category.label)}
                                onMouseEnter={() => setHoveredCategory(category.label)}
                                className={`text-xs px-2 py-1 rounded-md block transition-colors text-left border-none cursor-pointer ${
                                  hoveredCategory === category.label
                                    ? 'bg-[#e5efff] text-gray-900 font-medium'
                                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-600'
                                }`}
                              >
                                {category.label}
                              </button>
                            ))}
                            <div className="border-t border-gray-200 my-2"></div>
                            <button onClick={() => onCategorySelect?.('Other Categories')} className="text-xs text-gray-500 px-2 py-1 rounded-md hover:bg-indigo-50 hover:text-gray-600 block transition-colors text-left bg-transparent border-none cursor-pointer">••• Other Categories</button>
                          </>
                        )}
                      </div>
                      <div className="flex-1 pl-4">
                        {loadingSubCategories ? (
                          <p className="text-xs text-gray-500 px-2 py-1">Loading sub-categories...</p>
                        ) : hoveredCategory && subCategories.length > 0 ? (
                          <div>
                            <span className="text-xs font-semibold text-gray-900 block mb-2">{hoveredCategory}</span>
                            {subCategories.map((sub) => {
                              const categorySlug = hoveredCategory
                                .toLowerCase()
                                .replace(/&/g, '')
                                .replace(/\s+/g, '-')
                                .replace(/-+/g, '-')
                                .replace(/^-|-$/g, '');
                              return (
                                <Link
                                  key={sub.slug}
                                  href={`/categories/${categorySlug}?subCategory=${sub.slug || sub.name?.toLowerCase().replace(/\s+/g, '-')}`}
                                  className="text-xs text-gray-500 block py-0.5 hover:text-gray-900 text-left bg-transparent border-none cursor-pointer no-underline"
                                >
                                  {sub.label}
                                </Link>
                              );
                            })}
                          </div>
                        ) : hoveredCategory ? (
                          <p className="text-xs text-gray-500 px-2 py-1">No sub-categories available</p>
                        ) : (
                          <p className="text-xs text-gray-500 px-2 py-1">Hover over a category to see sub-categories</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </li>

              <li
                className="relative"
                onMouseEnter={() => setOpenDropdown('launches')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-[#ff6154] transition-colors duration-200 bg-transparent border-none cursor-pointer" suppressHydrationWarning>
                  Launches
                  <svg className="w-[14px] h-[14px] stroke-gray-400 transition-colors duration-200" viewBox="0 0 14 14" fill="none">
                    <path d="M3.5 6.25 7 9.75l3.5-3.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {openDropdown === 'launches' && (
                  <div
                    className="absolute top-[calc(100%-4px)] left-0 bg-white rounded-xl shadow-lg p-3 min-w-[340px] opacity-100 pointer-events-auto transition-all duration-200 z-100 border border-gray-100"
                    onMouseEnter={() => setOpenDropdown('launches')}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Launch archive'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full" style={{background: 'linear-gradient(to right,rgba(255,230,228,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#ffe6e4'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#F86C60" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M9 17.25s-.75 3-5.25 3c0-4.5 3-5.25 3-5.25m11.167-4.416c2.25-2.25 2.39-4.927 2.32-6.12a.75.75 0 0 0-.7-.7c-1.194-.071-3.869.068-6.12 2.32L7.5 12l4.5 4.5zM12.75 6.75H6.97a.75.75 0 0 0-.53.22l-3.22 3.22a.75.75 0 0 0 .425 1.272L7.5 12"/>
                            <path d="M17.25 11.25v5.78a.75.75 0 0 1-.22.53l-3.22 3.22a.75.75 0 0 1-1.272-.425L12 16.5"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Launch archive</span>
                        <span className="text-xs text-gray-500 block mt-0.5">Most-loved launches by the community</span>
                      </div>
                    </button>
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Launch Guide'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full mt-1" style={{background: 'linear-gradient(to right,rgba(229,239,255,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#e5efff'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#3979E3" strokeWidth="1.5">
                            <path strokeMiterlimit="10" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.5 7.5-6 3-3 6 6-3z"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Launch Guide</span>
                        <span className="text-xs text-gray-500 block mt-0.5">Checklists and pro tips for launching</span>
                      </div>
                    </button>
                  </div>
                )}
              </li>

              <li
                className="relative"
                onMouseEnter={() => setOpenDropdown('news')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-[#ff6154] transition-colors duration-200 bg-transparent border-none cursor-pointer" suppressHydrationWarning>
                  News
                  <svg className="w-[14px] h-[14px] stroke-gray-400 transition-colors duration-200" viewBox="0 0 14 14" fill="none">
                    <path d="M3.5 6.25 7 9.75l3.5-3.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {openDropdown === 'news' && (
                  <div
                    className="absolute top-[calc(100%-4px)] left-0 bg-white rounded-xl shadow-lg p-3 min-w-[320px] opacity-100 pointer-events-auto transition-all duration-200 z-100 border border-gray-100"
                    onMouseEnter={() => setOpenDropdown('news')}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Newsletter'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full" style={{background: 'linear-gradient(to right,rgba(234,233,255,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#eae9ff'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#6D68D4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M3 5.25h18V18a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 18z"/>
                            <path d="m21 5.25-9 8.25-9-8.25"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Newsletter</span>
                        <span className="text-xs text-gray-500 block mt-0.5">The best of Product Hunt, every day</span>
                      </div>
                    </button>
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Stories'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full mt-1" style={{background: 'linear-gradient(to right,rgba(255,233,244,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#ffe9f4'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#F468AC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M12 8.25a3 3 0 0 1 3-3h6a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75h-6a3 3 0 0 0-3 3M2.25 18a.75.75 0 0 0 .75.75h6a3 3 0 0 1 3 3V8.25a3 3 0 0 0-3-3H3a.75.75 0 0 0-.75.75z"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Stories</span>
                        <span className="text-xs text-gray-500 block mt-0.5">Tech news, interviews, and tips from makers</span>
                      </div>
                    </button>
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Changelog'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full mt-1" style={{background: 'linear-gradient(to right,rgba(207,252,219,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#cffcdb'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#579167" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M10.5 10.5h6m-6 3h6m3-9.75h-15a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-15a.75.75 0 0 0-.75-.75m-12 0v16.5"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Changelog</span>
                        <span className="text-xs text-gray-500 block mt-0.5">New Product Hunt features and releases</span>
                      </div>
                    </button>
                  </div>
                )}
              </li>

              <li
                className="relative"
                onMouseEnter={() => setOpenDropdown('forums')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-[#ff6154] transition-colors duration-200 bg-transparent border-none cursor-pointer" suppressHydrationWarning>
                  Forums
                  <svg className="w-[14px] h-[14px] stroke-gray-400 transition-colors duration-200" viewBox="0 0 14 14" fill="none">
                    <path d="M3.5 6.25 7 9.75l3.5-3.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {openDropdown === 'forums' && (
                  <div
                    className="absolute top-[calc(100%-4px)] left-0 bg-white rounded-xl shadow-lg p-3 min-w-[320px] opacity-100 pointer-events-auto transition-all duration-200 z-100 border border-gray-100"
                    onMouseEnter={() => setOpenDropdown('forums')}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Forums'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full" style={{background: 'linear-gradient(to right,rgba(255,233,248,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#ffe9f8'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#DE62B6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M6.71 13.5 3 16.5v-12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 .75.75v8.25a.75.75 0 0 1-.75.75z"/>
                            <path d="M7.5 13.5v3.75a.75.75 0 0 0 .75.75h9.04L21 21V9a.75.75 0 0 0-.75-.75H16.5"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Forums</span>
                        <span className="text-xs text-gray-500 block mt-0.5">Ask questions, find support, and connect</span>
                      </div>
                    </button>
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Kitty Points Leaderboard'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full mt-1" style={{background: 'linear-gradient(to right,rgba(255,230,228,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#ffe6e4'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#F86C60" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M9 17.25s-.75 3-5.25 3c0-4.5 3-5.25 3-5.25m11.167-4.416c2.25-2.25 2.39-4.927 2.32-6.12a.75.75 0 0 0-.7-.7c-1.194-.071-3.869.068-6.12 2.32L7.5 12l4.5 4.5z"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Kitty Points Leaderboard</span>
                        <span className="text-xs text-gray-500 block mt-0.5">The highest scoring community members</span>
                      </div>
                    </button>
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Streaks'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full mt-1" style={{background: 'linear-gradient(to right,rgba(255,228,228,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#ffe4e4'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#F10202" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M12.75 18c1.875-.316 3.432-1.875 3.75-3.75"/>
                            <path d="m10.5 9 2.463-6.75C14.987 3.93 19.5 8.264 19.5 13.5a7.5 7.5 0 0 1-15 0c0-2.866 1.352-5.462 2.906-7.5z"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Streaks</span>
                        <span className="text-xs text-gray-500 block mt-0.5">The most active community members</span>
                      </div>
                    </button>
                    <button onClick={(e) => { e.preventDefault(); onCategorySelect?.('Events'); }} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer text-left bg-transparent border-none w-full mt-1" style={{background: 'linear-gradient(to right,rgba(207,242,216,0.25) 50%,rgba(255,255,255,0.3) 50%)'}}>
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style={{background: '#cff2d8'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
                          <g stroke="#3F9E58" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                            <path d="M19.5 3.75h-15a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-15a.75.75 0 0 0-.75-.75m-3-1.5v3m-9-3v3m-3.75 3h16.5"/>
                            <path d="m8.625 14.25 2.25 2.25 4.5-4.5"/>
                          </g>
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-gray-900 font-medium block">Events</span>
                        <span className="text-xs text-gray-500 block mt-0.5">Meet others online and in-person</span>
                      </div>
                    </button>
                  </div>
                )}
              </li>

              <li><button className="text-sm font-semibold text-gray-600 hover:text-[#ff6154] transition-colors duration-200 bg-transparent border-none cursor-pointer" suppressHydrationWarning>Advertise</button></li>
            </ul>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3 justify-end">
            <SubscribeButton />
            <button
              className="flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#ff6154] text-white text-sm font-semibold border-none cursor-pointer whitespace-nowrap hover:bg-[#e5524a] transition-colors"
              onClick={() => setIsAuthModalOpen(true)}
              suppressHydrationWarning
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 20 20">
                <g clipPath="url(#si)">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.667" d="M2.782 5.833a8.333 8.333 0 1 1 0 8.333M10 13.334 13.333 10m0 0L10 6.667M13.333 10H1.667"/>
                </g>
                <defs>
                  <clipPath id="si">
                    <path fill="currentColor" d="M0 0h20v20H0z"/>
                  </clipPath>
                </defs>
              </svg>
              Sign in
            </button>
          </div>

        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => { window.location.href = '/dashboard'; }}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />
    </>
  );
};

export default FiverrHero;

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthModal from "@/components/common/AuthModal";
import { useAuth } from "@/components/providers/AuthProvider";
import { signOutUser } from "@/lib/firebase/auth";
import { CATEGORY_HERO_BG, CATEGORY_PAGE_WIDTH } from "@/lib/category-page-layout";
import { ROUTES } from "@/lib/routes";
import { DEFAULT_CATEGORY_SECTION_LINKS } from "@/lib/category-section-nav";
import type { CategoryAudience, CategoryPageNavProps } from "@/types";
export type { CategoryAudience, CategoryPageNavProps };

/** Enter compact (white) nav after scrolling past this. */
const SCROLL_ENTER_COMPACT = 100;
/** Return to hero nav only when scrolled back above this (hysteresis). */
const SCROLL_LEAVE_COMPACT = 32;
/** Show section sub-nav when scrolling down past hero. */
const SCROLL_SECTION_NAV_MIN = 180;

const CategoryPageNav: React.FC<CategoryPageNavProps> = ({
  categoryLabel,
  hideCategoryLabel = false,
  forceWhiteHeader = false,
  activeAudience = "talent",
  talentHref = "/categories/digital-marketing",
  consultingHref = "/categories/consulting",
  sectionLinks = DEFAULT_CATEGORY_SECTION_LINKS,
}) => {
  const router = useRouter();
  const { authenticated, loading: authLoading } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [isCompactNav, setIsCompactNav] = useState(false);
  const [showSectionNav, setShowSectionNav] = useState(false);
  const [activeSection, setActiveSection] = useState(sectionLinks[0]?.href ?? "#our-talent");
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;

      setIsCompactNav((prev) => {
        if (!prev && y > SCROLL_ENTER_COMPACT) return true;
        if (prev && y < SCROLL_LEAVE_COMPACT) return false;
        return prev;
      });

      if (y < SCROLL_LEAVE_COMPACT) {
        setShowSectionNav(false);
      } else if (y > SCROLL_SECTION_NAV_MIN && y > lastScrollY.current) {
        setShowSectionNav(true);
      } else if (y < lastScrollY.current) {
        setShowSectionNav(false);
      }

      lastScrollY.current = y;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openSignIn = () => setAuthOpen(true);

  const handleSignOut = async () => {
    await signOutUser();
  };

  const isHeroNav = !isCompactNav;
  const borderHero = "border-[var(--color-category-hero-border)]";
  const borderLight = "border-[var(--color-category-border)]";

  const effectiveHeroNav = forceWhiteHeader ? false : isHeroNav;

  const mainLinkClass = effectiveHeroNav
    ? "text-[16px] font-semibold text-white/90 hover:text-white"
    : "text-[16px] font-semibold text-[#62646a] hover:text-[#222325]";

  const authLinkClass = effectiveHeroNav
    ? "text-white/90 hover:text-white"
    : "text-brand-blue hover:underline";

  return (
    <>
      {/* Fixed nav — gradient on shell + each hero band so Related Skills never shows solid #080e1f */}
      <div
        className={`fixed inset-x-0 top-0 z-50 ${effectiveHeroNav ? CATEGORY_HERO_BG : ""}`}
      >
        <header
          className={
            effectiveHeroNav
              ? "bg-transparent text-white"
              : "bg-white text-(--color-category-navy) shadow-sm"
          }
        >
          {/* Main nav row */}
          <div
            className={`border-b ${effectiveHeroNav ? `${borderHero} ${CATEGORY_HERO_BG}` : borderLight}`}
          >
            <div className={CATEGORY_PAGE_WIDTH}>
              <div className="flex h-20 items-center justify-between gap-6">
                <div className="flex min-w-0 flex-1 items-center gap-6">
                  <Link href="/" className="flex shrink-0 items-baseline gap-2 hover:opacity-90">
                    <span
                      className={`text-[26px] font-bold tracking-tight ${
                        effectiveHeroNav ? "text-white" : "text-fiverr-dark"
                      }`}
                    >
                      RealEstate Club.
                    </span>
                    {!hideCategoryLabel && categoryLabel ? (
                      <span
                        className={`text-[26px] font-normal ${
                          effectiveHeroNav ? "text-white/70" : "text-fiverr-gray"
                        }`}
                      >
                        {categoryLabel}
                      </span>
                    ) : null}
                  </Link>

                  <div
                    className={`hidden h-11 min-w-[360px] max-w-[560px] flex-1 items-center overflow-hidden rounded border lg:flex ${
                      effectiveHeroNav
                        ? "border-white/30 bg-white"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    <input
                      type="search"
                      placeholder="What service are you looking for today?"
                      className="h-full w-full px-4 text-[16px] text-fiverr-dark outline-none placeholder:text-[#95979d]"
                    />
                    <button
                      type="button"
                      aria-label="Search services"
                      className="flex h-full w-12 items-center justify-center bg-[#222325] text-white hover:bg-black"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                        <path d="m15.89 14.653-3.793-3.794a.37.37 0 0 0-.266-.109h-.412A6.499 6.499 0 0 0 6.5 0C2.91 0 0 2.91 0 6.5a6.499 6.499 0 0 0 10.75 4.919v.412c0 .1.04.194.11.266l3.793 3.794a.375.375 0 0 0 .531 0l.707-.707a.375.375 0 0 0 0-.53ZM6.5 11.5c-2.763 0-5-2.238-5-5 0-2.763 2.237-5 5-5 2.762 0 5 2.237 5 5 0 2.762-2.238 5-5 5Z"></path>
                      </svg>
                    </button>
                  </div>
                  <a
                    href="#"
                    className="hidden shrink-0 items-center gap-1 text-[16px] font-semibold text-[#62646a] transition-colors hover:text-[#222325] xl:inline-flex"
                  >
                    RealEstate Club Pro
                    <svg
                      width="10"
                      height="7"
                      viewBox="0 0 14 9"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      className="opacity-70"
                      aria-hidden
                    >
                      <path d="M.19 1.272.81.653a.375.375 0 0 1 .53 0L7 6.3 12.66.653a.375.375 0 0 1 .53 0l.62.62a.375.375 0 0 1 0 .53L7.264 8.346a.375.375 0 0 1-.53 0L.19 1.802a.375.375 0 0 1 0-.53Z"></path>
                    </svg>
                  </a>
                </div>

                <div className="hidden items-center gap-6 md:flex">
                  {authenticated ? (
                    <button type="button" onClick={handleSignOut} className={authLinkClass}>
                      Sign out
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={openSignIn}
                      disabled={authLoading}
                      className={`${authLinkClass} disabled:opacity-60`}
                    >
                      Sign in
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

        </header>

        {/* Section nav overlays content — does not change page scroll height */}
        <div
          className={`absolute inset-x-0 top-full overflow-hidden border-b bg-white shadow-sm transition-[max-height,opacity] duration-200 ease-out ${
            showSectionNav ? `max-h-11 opacity-100 ${borderLight}` : "max-h-0 border-transparent opacity-0"
          }`}
          aria-hidden={!showSectionNav}
        >
          <div className={CATEGORY_PAGE_WIDTH}>
            <nav
              aria-label="Page sections"
              className="flex h-11 flex-nowrap items-stretch gap-0 overflow-x-auto scrollbar-hide"
            >
              {sectionLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveSection(link.href)}
                    className={`relative flex shrink-0 items-center px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-brand-blue-lighter text-brand-blue"
                        : "text-(--color-category-nav-muted) hover:text-brand-blue"
                    }`}
                  >
                    {isActive ? (
                      <span className="absolute inset-x-0 top-0 h-0.5 bg-brand-blue" aria-hidden />
                    ) : null}
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          router.push(ROUTES.dashboard);
          router.refresh();
        }}
      />
    </>
  );
};

export default CategoryPageNav;

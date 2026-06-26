/** Toptal-style page grid — shared horizontal width for nav, hero, and main content. */
export const CATEGORY_PAGE_WIDTH =
  "mx-auto w-full max-w-[1400px] px-6";

/** Toptal hero/nav background — single class (do not add bg-gradient-to-tl; it overrides this). */
export const CATEGORY_HERO_BG = "gradient-blue-darker bg-cover";

/** Outer hero shell — same as Toptal: margin-top -110px, mb-14. */
export const CATEGORY_HERO_WRAPPER = `${CATEGORY_HERO_BG} -mt-[110px] mb-14 overflow-hidden`;

/** Inner hero grid — extra top padding clears fixed nav. */
export const CATEGORY_HERO_SECTION =
  `${CATEGORY_PAGE_WIDTH} col-span-12 grid grid-cols-11 items-center gap-0 pt-52 pb-10 md:gap-0 lg:gap-4 lg:pt-56 lg:pb-8 xl:gap-4`;

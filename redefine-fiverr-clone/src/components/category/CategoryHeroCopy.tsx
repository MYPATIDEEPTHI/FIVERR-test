// import React from "react";
// import type { CategoryHeroCopyProps } from "@/types";

// const STAR_EMPTY =
//   "https://assets.toptal.io/images?url=https%3A%2F%2Ffrontier-assets.toptal.com%2F989efa65debe62ff.svg";
// const STAR_FILLED =
//   "https://assets.toptal.io/images?url=https%3A%2F%2Ffrontier-assets.toptal.com%2F2f8379d23f536e4c.svg";

// const CategoryHeroCopy: React.FC<CategoryHeroCopyProps> = ({ config }) => {
//   const line2 =
//     config.titleLine2 &&
//     (config.titleLine2Strong ? (
//       <strong className="font-semibold">{config.titleLine2}</strong>
//     ) : (
//       config.titleLine2
//     ));

//   return (
//     <div className="w-full">
//       <h1 className="paragraph-xs mb-2 whitespace-nowrap font-regular uppercase leading-2 text-white opacity-70">
//         {config.eyebrow}
//       </h1>

//       <h2
//         data-testid="hero-title"
//         className="mb-6 break-words pb-1 text-2xl font-semibold leading-7 text-white md:mb-5 md:text-3xl md:leading-8 lg:mb-5 [&>a]:text-white [&>strong]:font-semibold"
//       >
//         Hire the{" "}
//         <a
//           href="#top3"
//           rel="nofollow"
//           className="text-white underline decoration-1 underline-offset-[12px] visited:text-white hover:no-underline"
//         >
//           Top 3%
//         </a>{" "}
//         of {config.titleLine1Suffix}
//         {config.titleLine2 ? (
//           <>
//             <br />
//             <span className="mt-2 inline-block">{line2}</span>
//           </>
//         ) : null}
//       </h2>

//       <p className="mb-6 text-base font-light leading-relaxed text-white lg:mb-4">{config.description}</p>

//       <div className="flex w-full flex-col justify-self-center md:w-fit lg:justify-self-start">
//         <a
//           href="#hire"
//           className="box-border inline-block cursor-pointer rounded-md border-0 border-solid bg-[var(--color-category-cta)] px-12 py-3 text-center font-semibold text-white outline-none transition-colors hover:bg-[var(--color-category-cta-hover)] focus-visible:ring-4 focus-visible:ring-brand-blue/50 active:bg-[var(--color-category-cta-hover)] paragraph-md"
//         >
//           {config.hireCta}
//         </a>
//         <p className="paragraph-xs mt-2 self-center font-bold text-gray-100 lg:self-start">
//           No-Risk Trial, Pay Only If Satisfied.
//         </p>
//       </div>

//       <div
//         className="paragraph-sm mt-12 text-center font-light text-white lg:text-left"
//         title="These reviews are from clients who hired RealEstate Club talent."
//       >
//         <div className="mx-auto mb-2 h-4 w-20 bg-contain lg:mx-0 lg:mb-1" style={{ backgroundImage: `url(${STAR_EMPTY})` }}>
//           <div className="h-4 bg-contain" style={{ backgroundImage: `url(${STAR_FILLED})`, width: "78.4px" }} />
//         </div>
//         <span className="font-semibold">
//           Clients rate <em className="not-italic font-semibold">{config.ratingRole}</em>
//         </span>{" "}
//         <em id="ratingValue" className="not-italic font-semibold">
//           4.9
//         </em>
//         &nbsp;/&nbsp;5.0 on average based on {config.reviewCount} reviews.
//       </div>
//     </div>
//   );
// };

// export default CategoryHeroCopy;

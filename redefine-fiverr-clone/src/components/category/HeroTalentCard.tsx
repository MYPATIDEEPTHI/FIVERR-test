import React from "react";
import Link from "next/link";
import { AVATAR_CLIP } from "@/lib/hero-carousel-data";
import type { HeroCardStackSize, HeroTalentCardProps } from "@/types";
export type { HeroCardStackSize };

const SIZE_STYLES: Record<
  HeroCardStackSize,
  {
    card: string;
    image: string;
    body: string;
    name: string;
    showVerified: boolean;
    showRole: boolean;
    showCompany: boolean;
  }
> = {
  lg: {
    card: "w-[280px]",
    image: "h-[280px]",
    body: "gap-1 p-6",
    name: "text-base",
    showVerified: true,
    showRole: true,
    showCompany: true,
  },
  md: {
    card: "w-[276px]",
    image: "h-[262px]",
    body: "gap-1 p-5",
    name: "text-sm",
    showVerified: true,
    showRole: true,
    showCompany: false,
  },
  sm: {
    card: "w-[268px]",
    image: "h-[228px]",
    body: "gap-1 p-4",
    name: "text-sm",
    showVerified: true,
    showRole: false,
    showCompany: false,
  },
};

const ROLE_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0">
    <path
      d="M11.9463 12.9597C12.7008 12.9597 13.3125 12.348 13.3125 11.5935C13.3125 10.839 12.7008 10.2273 11.9463 10.2273C11.1918 10.2273 10.5801 10.839 10.5801 11.5935C10.5801 12.348 11.1918 12.9597 11.9463 12.9597Z"
      stroke="#455065"
    />
    <path
      d="M11.9811 10.7506V2.03142L4.68555 12.4064C4.68555 12.4064 8.68172 15.8753 8.68172 19.5313V22M12.018 2L19.315 12.375C19.315 12.375 15.2819 15.8438 15.2819 19.4998V21.9686M14.9308 19.4247H8.72544"
      stroke="#455065"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HeroTalentCard: React.FC<HeroTalentCardProps> = ({
  talent,
  categorySlug,
  profileHref,
  stackSize = "lg",
}) => {
  const href = profileHref ?? `/categories/${categorySlug}/${talent.slug}`;
  const s = SIZE_STYLES[stackSize];

  return (
    <article
      className={`overflow-hidden rounded-none bg-white text-gray-900 shadow-md ${s.card}`}
      data-testid="talent-card"
    >
      <figure
        className={`caliber-avatar relative z-0 m-0 flex w-full flex-none bg-white ${s.image}`}
        style={
          {
            "--caliber-avatar-clip-path-x": AVATAR_CLIP.x,
            "--caliber-avatar-clip-path-y": AVATAR_CLIP.y,
            "--caliber-avatar-clip-path-x-percentage": AVATAR_CLIP.xPct,
            "--caliber-avatar-clip-path-y-percentage": AVATAR_CLIP.yPct,
          } as React.CSSProperties
        }
      >
        <div className="caliber-avatar-clip z-20 flex flex-auto overflow-hidden bg-gray-400">
          <img
            alt={talent.name}
            src={talent.image}
            loading="lazy"
            decoding="async"
            className="block aspect-square h-auto max-w-full basis-full object-cover align-middle"
          />
        </div>
        {stackSize === "lg" ? (
          <>
            <Link
              href={href}
              className="caliber-avatar-clip peer absolute z-30 flex h-full w-full items-center justify-center border-0 border-solid bg-brand-blue-darker/70 px-2 text-center text-white opacity-0 no-underline transition-opacity duration-200 hover:opacity-100 focus:opacity-100 group-hover:opacity-100 heading-xs font-regular outline-none"
              aria-label={`View ${talent.name}`}
            >
              View {talent.name}
            </Link>
            <svg
              className="pointer-events-none absolute z-30 block align-middle text-brand-blue"
              fill="currentColor"
              viewBox="0 0 14 20"
              xmlns="http://www.w3.org/2000/svg"
              style={{ bottom: "3.5px", left: "3.5px", height: "17.5px" }}
              aria-hidden
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M5.31434 0L13.6348 8.63889L7.39445 15.0694L10.2529 18.0278L8.34728 20L0 11.3333L6.21349 4.91667L3.38186 1.98611L5.31434 0ZM5.50223 12.875C5.56933 12.8889 5.62301 12.8889 5.67669 12.875C5.73037 12.8611 5.78405 12.8333 5.87799 12.7222L9.42088 9.05556C9.52824 8.95833 9.55508 8.90278 9.5685 8.84722C9.58192 8.77778 9.58192 8.72222 9.5685 8.66667C9.55508 8.61111 9.51482 8.55556 9.42088 8.45833L8.2936 7.29167C8.19966 7.18056 8.14598 7.15278 8.0923 7.13889C8.0252 7.125 7.97152 7.125 7.91784 7.13889C7.86416 7.15278 7.81048 7.19444 7.71654 7.29167L4.17364 10.9583C4.06628 11.0556 4.03944 11.1111 4.02602 11.1667C4.0126 11.2361 4.0126 11.2917 4.02602 11.3472C4.03944 11.4028 4.0797 11.4583 4.17364 11.5556L5.30092 12.7222C5.39487 12.8333 5.44854 12.8611 5.50223 12.875Z"
              />
            </svg>
          </>
        ) : null}
      </figure>

      <div className={`flex flex-col items-start ${s.body}`}>
        <Link
          href={href}
          className={`font-semibold text-brand-blue visited:text-brand-blue hover:underline ${s.name}`}
        >
          {talent.name}
        </Link>

        {s.showVerified ? (
          <div className="paragraph-sm flex flex-wrap items-start gap-2.5 text-brand-green-darker">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mt-0.5 shrink-0 text-brand-green-darker"
              role="img"
              aria-label="Verified Badge"
            >
              <rect className="text-white" fill="currentColor" x="4.5" y="4.5" width="7" height="7" />
              <path
                fill="currentColor"
                d="m2.3438,5.6562l-2.3438,2.3438,2.3438,2.3438v3.3137h3.3137l2.3425,2.3425,2.3425-2.3425h3.315v-3.315l2.3425-2.3425-2.3425-2.3425v-3.3137h-3.3138l-2.3437-2.3438-2.3438,2.3438h-3.3125v3.3125Zm5.0488,2.7528l2.754-2.7654.9705.9739-3.7245,3.7399-.9705-.9739-1.3672-1.3733.9705-.9752,1.3672,1.3739Z"
              />
              <path
                className="text-white"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.1465 5.64374L7.39254 8.4091L6.02535 7.03518L5.05485 8.01039L6.42204 9.38364L7.39254 10.3575L11.117 6.61761L10.1465 5.64374Z"
                fill="currentColor"
              />
            </svg>
            <span>
              <strong className="font-bold">Verified Expert&nbsp;</strong>
              <span className="inline-block">in {talent.verifiedArea}</span>
            </span>
          </div>
        ) : null}

        {s.showRole ? (
          <div className="flex items-center gap-1 text-sm text-gray-700">
            {ROLE_ICON}
            {talent.role}
          </div>
        ) : null}

        {s.showCompany ? (
          <div className="mt-3 flex w-full flex-col items-start">
            <span className="paragraph-xs mb-2 font-regular uppercase text-gray-700">Previously at</span>
            <img alt={talent.companyName} src={talent.companyLogo} className="h-8" loading="lazy" />
          </div>
        ) : null}
      </div>
    </article>
  );
};

export default HeroTalentCard;

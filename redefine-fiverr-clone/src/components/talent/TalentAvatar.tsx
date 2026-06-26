import React from "react";
import Link from "next/link";
import type { TalentAvatarProps } from "@/types";

const AVATAR_CLIP_STYLE = {
  "--caliber-avatar-clip-path-x": "20%",
  "--caliber-avatar-clip-path-y": "80%",
  "--caliber-avatar-clip-path-x-percentage": 0.2,
  "--caliber-avatar-clip-path-y-percentage": 0.8,
} as React.CSSProperties;

const TalentAvatar: React.FC<TalentAvatarProps> = ({
  name,
  image,
  profileHref,
  variant = "default",
}) => {
  const firstName = name.split(" ")[0];
  const stableFallback = `https://picsum.photos/seed/${encodeURIComponent(name)}/300/300`;
  const safeImage = !image || image === "https://i.pravatar.cc/300" ? stableFallback : image;

  const avatarFigure = (
    <figure
      className={`group relative m-0 flex flex-1 bg-white caliber-avatar ${
        variant === "card" ? "talent-card__avatar-wrap z-[2] w-auto" : "z-[2] w-full"
      }`}
      style={AVATAR_CLIP_STYLE}
    >
      <div
        className={`caliber-avatar-clip z-20 flex flex-auto overflow-hidden bg-gray-400 ${
          variant === "card" ? "talent-card__avatar-clip" : "aspect-square w-full"
        }`}
      >
        <img
          alt={`${name}, ${variant === "card" ? "Freelance UX Designer" : "Senior consultant for hire"}.`}
          src={safeImage}
          loading="lazy"
          decoding="async"
          className="block aspect-square h-auto max-w-full basis-full object-cover align-middle"
        />
      </div>
      <Link
        href={profileHref}
        itemProp="url"
        aria-label="View full profile"
        className="caliber-avatar-clip peer absolute z-30 flex h-full w-full items-center justify-center border-0 border-solid bg-brand-blue-darker/70 px-2 text-center text-white opacity-0 no-underline transition-opacity duration-200 hover:opacity-100 focus:opacity-100 group-hover:opacity-100 paragraph-sm font-semibold outline-none"
      >
        View full profile
      </Link>
      <svg
        className="pointer-events-none absolute z-30 block align-middle text-brand-blue"
        fill="currentColor"
        viewBox="0 0 14 20"
        xmlns="http://www.w3.org/2000/svg"
        style={{ bottom: "3.2px", left: "3.2px", height: "16px" }}
        aria-hidden
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.31434 0L13.6348 8.63889L7.39445 15.0694L10.2529 18.0278L8.34728 20L0 11.3333L6.21349 4.91667L3.38186 1.98611L5.31434 0ZM5.50223 12.875C5.56933 12.8889 5.62301 12.8889 5.67669 12.875C5.73037 12.8611 5.78405 12.8333 5.87799 12.7222L9.42088 9.05556C9.52824 8.95833 9.55508 8.90278 9.5685 8.84722C9.58192 8.77778 9.58192 8.72222 9.5685 8.66667C9.55508 8.61111 9.51482 8.55556 9.42088 8.45833L8.2936 7.29167C8.19966 7.18056 8.14598 7.15278 8.0923 7.13889C8.0252 7.125 7.97152 7.125 7.91784 7.13889C7.86416 7.15278 7.81048 7.19444 7.71654 7.29167L4.17364 10.9583C4.06628 11.0556 4.03944 11.1111 4.02602 11.1667C4.0126 11.2361 4.0126 11.2917 4.02602 11.3472C4.03944 11.4028 4.0797 11.4583 4.17364 11.5556L5.30092 12.7222C5.39487 12.8333 5.44854 12.8611 5.50223 12.875Z"
        />
      </svg>
    </figure>
  );

  const viewButton = (
    <Link
      href={profileHref}
      className="relative z-[2] block w-full cursor-pointer rounded-md border-0 border-solid bg-brand-green px-[25px] py-2 text-center text-white no-underline transition-colors hover:bg-brand-green-dark active:bg-brand-green-darker paragraph-sm font-semibold outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/50"
    >
      View {firstName}
    </Link>
  );

  if (variant === "card") {
    return (
      <div className="talent-card__left">
        {avatarFigure}
        {viewButton}
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-[224px] flex-shrink-0 flex-col items-stretch">
      {avatarFigure}
      <div className="mt-3 w-full">{viewButton}</div>
    </div>
  );
};

export default TalentAvatar;

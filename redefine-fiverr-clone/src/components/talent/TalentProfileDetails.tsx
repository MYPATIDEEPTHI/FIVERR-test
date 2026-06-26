import React from "react";
import Link from "next/link";
import type { TalentProfileDetailsProps } from "@/types";
import TalentBioExpandable from "./TalentBioExpandable";
import TalentSkillTagsRow from "./TalentSkillTagsRow";

const TalentProfileDetails: React.FC<TalentProfileDetailsProps> = ({
  talent,
  profileHref,
  verifiedArea,
  maxSkillTags = 5,
  variant = "default",
}) => {
  const companyLabel = (talent.company ?? "").trim();
  const memberSinceLabel = talent.memberSince
    ? `${companyLabel ? `${companyLabel} ` : ""}Member Since ${talent.memberSince}`
    : companyLabel || "Member";

  if (variant === "card") {
    return (
      <div>
        <h3 itemProp="name" data-testid="talent-name" className="text-base font-semibold leading-none">
          <Link
            href={profileHref}
            className="relative z-[2] text-brand-blue visited:text-brand-blue hover:underline"
          >
            {talent.name}
          </Link>
        </h3>

        <div className="mt-1 text-gray-700">
          <div className="mb-1">{talent.title}</div>
          <TalentSkillTagsRow skills={talent.skills} profileHref={profileHref} maxVisible={maxSkillTags} />
        </div>

        <div data-testid="tooltip-trigger" className="relative z-[2] mt-2" role="img" aria-label="Verified Expert">
          <div className="paragraph-sm flex items-start gap-2.5 text-brand-green-darker">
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
              <span className="inline-block">in&nbsp;{verifiedArea}</span>
            </span>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap gap-2 gap-x-5">
          <div className="paragraph-xs flex gap-1 text-gray-700">
            <svg width="16" height="16" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" className="shrink-0 pt-0.5">
              <circle r="5" cx="5" cy="5" fill="#d4d0ee" />
            </svg>
            {talent.timezone}
          </div>
          <div className="paragraph-xs flex gap-1 text-gray-700">
            <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M8 16c4-4.5 6-7.8 6-10A6 6 0 0 0 2 6c0 2.2 2 5.5 6 10ZM3 6a5 5 0 0 1 10 0c0 1.8-1.7 4.6-5 8.5C4.7 10.6 3 7.8 3 6Zm5 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 6a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z"
                fill="currentColor"
              />
            </svg>
            {talent.location}
          </div>
          <div className="paragraph-xs flex gap-1 text-gray-700">
            <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4 1H3v1H0v13h16V2h-3V1h-1v1H4V1ZM3 3v1h1V3h8v1h1V3h2v2H1V3h2ZM1 6v8h14V6H1Z"
                fill="currentColor"
              />
            </svg>
            {memberSinceLabel}
          </div>
        </div>

        <TalentBioExpandable
          description={talent.description}
          className="mt-6 text-gray-700"
          clampClassName="line-clamp-3"
        />
      </div>
    );
  }

  return (
    <div className="paragraph-sm">
      <h3 itemProp="name" data-testid="talent-name" className="text-base font-semibold leading-none">
        <Link
          href={profileHref}
          className="relative z-[2] text-brand-blue visited:text-brand-blue hover:underline"
        >
          {talent.name}
        </Link>
      </h3>

      <div className="mt-1 text-gray-700">
        <div className="mb-1">{talent.title}</div>
        <TalentSkillTagsRow skills={talent.skills} profileHref={profileHref} maxVisible={maxSkillTags} />
      </div>

      <div data-testid="tooltip-trigger" className="relative z-[2] mt-2" role="img" aria-label="Verified Expert">
        <div className="paragraph-sm flex items-start gap-2.5 text-brand-green-darker">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mt-0.5 shrink-0 text-brand-green-darker"
            aria-hidden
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
            <span className="inline-block">in&nbsp;{verifiedArea}</span>
          </span>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-2 gap-x-5">
        <div className="paragraph-xs flex gap-1 text-gray-700">
          <svg width="16" height="16" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" className="shrink-0 pt-0.5">
            <circle r="5" cx="5" cy="5" fill="#d4d0ee" />
          </svg>
          {talent.timezone}
        </div>
        <div className="paragraph-xs flex gap-1 text-gray-700">
          <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 16c4-4.5 6-7.8 6-10A6 6 0 0 0 2 6c0 2.2 2 5.5 6 10ZM3 6a5 5 0 0 1 10 0c0 1.8-1.7 4.6-5 8.5C4.7 10.6 3 7.8 3 6Zm5 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 6a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z"
              fill="currentColor"
            />
          </svg>
          {talent.location}
        </div>
        <div className="paragraph-xs flex gap-1 text-gray-700">
          <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4 1H3v1H0v13h16V2h-3V1h-1v1H4V1ZM3 3v1h1V3h8v1h1V3h2v2H1V3h2ZM1 6v8h14V6H1Z"
              fill="currentColor"
            />
          </svg>
          {memberSinceLabel}
        </div>
      </div>

      <TalentBioExpandable
        description={talent.description}
        className="mt-6 text-gray-700"
        clampClassName="line-clamp-3"
      />
    </div>
  );
};

export default TalentProfileDetails;

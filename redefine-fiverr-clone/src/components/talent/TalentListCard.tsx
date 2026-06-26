"use client";

import React from "react";
import styles from "./TalentListCard.module.css";
import type { TalentListCardProps } from "@/types";
import { useTalentPortfolio } from "@/lib/hooks/useTalentPortfolio";
import TalentPortfolioGallery from "./TalentPortfolioGallery";
import TalentAvatar from "./TalentAvatar";
import TalentProfileDetails from "./TalentProfileDetails";

const TalentListCard: React.FC<TalentListCardProps> = ({ talent, categorySlug }) => {
  const { portfolio } = useTalentPortfolio(talent);

  const profileHref = `/categories/${categorySlug}/${talent.slug}`;
  const hasRichPortfolio = Boolean(portfolio && portfolio.projects.length > 0);
  const verifiedArea = talent.slug === "lee-shea" ? "Design" : talent.expertArea;

  if (hasRichPortfolio && portfolio) {
    return (
      <article
        className={styles["talent-card"] + " talent-card"}
        id={talent.slug}
        itemType="https://schema.org/Person"
      >
        <TalentAvatar
          name={talent.name}
          image={talent.image}
          profileHref={profileHref}
          variant="card"
        />

        <div className="talent-card__right paragraph-sm">
          <div className="talent-card__body">
            <TalentProfileDetails
              talent={talent}
              profileHref={profileHref}
              verifiedArea={verifiedArea}
              variant="card"
            />
          </div>
          <div className="mt-5">
            <TalentPortfolioGallery
              projects={portfolio.projects}
              categorySlug={categorySlug}
              talentSlug={talent.slug}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={styles["talent-card"] + " flex flex-col gap-4 rounded-lg border border-gray-100 bg-white p-6 shadow-sm sm:flex-row sm:items-start sm:gap-6 talent-card"}
      id={`talent-${talent.id}`}
      itemType="https://schema.org/Person"
    >
      <TalentAvatar name={talent.name} image={talent.image} profileHref={profileHref} />

      <div className="flex min-w-0 flex-1 flex-col paragraph-sm">
        <TalentProfileDetails
          talent={talent}
          profileHref={profileHref}
          verifiedArea={verifiedArea}
        />
        <div className="mt-5 flex flex-wrap gap-1.5">
          {talent.skills.map((skill, idx) => (
            <span
              key={idx}
              className="paragraph-xs whitespace-nowrap rounded-full border border-gray-200 bg-white px-2 py-0.5 text-gray-600"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default TalentListCard;

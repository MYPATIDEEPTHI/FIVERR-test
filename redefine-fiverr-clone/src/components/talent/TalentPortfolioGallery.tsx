"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PortfolioProjectDetail, PortfolioThumb, TalentPortfolioGalleryProps } from "@/types";
import {
  getCoverVariantPreviewImageUrls,
  getProjectCoverVariants,
} from "@/lib/portfolio-cover-variants";
import { getProjectHref } from "@/lib/routes";

function buildPortfolioThumbs(projects: PortfolioProjectDetail[]): PortfolioThumb[] {
  return projects.flatMap((project) => {
    const variants = getProjectCoverVariants(project);
    return variants.map((variant, variantIndex) => ({
      project,
      variant,
      variantIndex,
    }));
  });
}

const TalentPortfolioGallery: React.FC<TalentPortfolioGalleryProps> = ({
  projects,
  categorySlug,
  talentSlug,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [panelVisible, setPanelVisible] = useState(false);
  const [arrowLeft, setArrowLeft] = useState(40);
  const thumbsRowRef = useRef<HTMLDivElement>(null);

  const hrefForThumb = useCallback(
    (thumb: PortfolioThumb) => {
      const variantCount = getProjectCoverVariants(thumb.project).length;
      return getProjectHref(
        categorySlug,
        talentSlug,
        thumb.project.slug,
        variantCount > 1 ? { coverIndex: thumb.variantIndex } : undefined
      );
    },
    [categorySlug, talentSlug]
  );

  const handleThumbEnter = useCallback((idx: number, el: HTMLElement) => {
    setActiveIdx(idx);
    if (thumbsRowRef.current) {
      const elRect = el.getBoundingClientRect();
      const rowRect = thumbsRowRef.current.getBoundingClientRect();
      setArrowLeft(Math.max(10, elRect.left - rowRect.left + el.offsetWidth / 2 - 7));
    }
  }, []);

  useEffect(() => {
    const len = buildPortfolioThumbs(projects).length;
    if (len === 0) return;
    setActiveIdx((i) => Math.min(i, len - 1));
  }, [projects]);

  if (projects.length === 0) return null;

  const thumbs = buildPortfolioThumbs(projects);
  const safeIdx = Math.min(activeIdx, Math.max(0, thumbs.length - 1));
  const activeThumb = thumbs[safeIdx];
  const activeProject = activeThumb?.project;
  const previewImages = activeThumb
    ? getCoverVariantPreviewImageUrls(
        activeThumb.project,
        activeThumb.variant,
        activeThumb.variantIndex
      )
    : [];

  return (
    <div className="talent-card__portfolio">
      <div
        className={`talent-card__hover-zone${panelVisible ? " talent-card__hover-zone--open" : ""}`}
        onMouseEnter={() => setPanelVisible(true)}
        onMouseLeave={() => setPanelVisible(false)}
        data-testid="card-skill-portfolio-wrapper"
      >
        <Link
          href={activeProject && activeThumb ? hrefForThumb(activeThumb) : "#"}
          className="talent-card__preview-panel block no-underline"
          data-testid="card-skill-portfolio"
          aria-label={`Open ${activeProject?.title ?? "project"} portfolio`}
        >
          <div className="talent-card__preview-images">
            {previewImages.map((src, i) =>
              activeProject && activeThumb ? (
                <div
                  key={`${activeProject.slug}-${activeThumb.variant.id}-preview-${i}`}
                  className="talent-card__preview-img-wrap"
                >
                  <img
                    src={src}
                    alt={`${activeProject.title} preview ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : null
            )}
          </div>
          <div className="talent-card__preview-arrow" style={{ left: arrowLeft }} aria-hidden />
        </Link>

        <div className="talent-card__thumbs" ref={thumbsRowRef}>
          {thumbs.map((thumb, idx) => (
            <Link
              key={`${thumb.project.slug}-${thumb.variant.id}`}
              href={hrefForThumb(thumb)}
              className={`talent-card__thumb${safeIdx === idx ? " talent-card__thumb--active" : ""}`}
              onMouseEnter={(e) => handleThumbEnter(idx, e.currentTarget)}
              data-testid="talent-card-overlay-link"
            >
              {thumb.variant.coverImage ? (
                <img
                  src={thumb.variant.coverImage}
                  alt={thumb.variant.coverAlt || thumb.project.coverAlt}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="flex h-full min-h-[48px] w-full items-center justify-center bg-gray-200 px-1 text-center text-[10px] leading-tight text-gray-500">
                  {thumb.project.title}
                </div>
              )}
              <div className="talent-card__thumb-overlay" data-testid="talent-card-overlay">
                <span>View Project</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TalentPortfolioGallery;

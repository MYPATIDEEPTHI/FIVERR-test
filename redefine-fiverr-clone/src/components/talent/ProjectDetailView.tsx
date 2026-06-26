"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectDetailViewProps } from "@/types";
export type { ProjectDetailViewProps };
import {
  getDetailViewDescriptionSections,
  getDetailViewGalleryImages,
  getProjectCoverVariants,
} from "@/lib/portfolio-cover-variants";
import { getProjectHref } from "@/lib/routes";

const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  portfolio,
  project,
  categorySlug,
  initialCoverIndex = 0,
  onClose,
  onChangeProject,
  variant = "page",
}) => {
  const router = useRouter();
  const coverVariants = getProjectCoverVariants(project);
  const clampedInitial = Math.min(
    Math.max(0, initialCoverIndex),
    Math.max(0, coverVariants.length - 1)
  );
  const [activeCoverIndex, setActiveCoverIndex] = useState(clampedInitial);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(true);

  const activeCover = coverVariants[activeCoverIndex] ?? coverVariants[0];
  const galleryImages = getDetailViewGalleryImages(project, activeCover);
  const descriptionSections = getDetailViewDescriptionSections(project, activeCover);
  const activeCaption = activeCover?.caption ?? project.caption;

  const projectIndex = portfolio.projects.findIndex((p) => p.slug === project.slug);
  const hasPrevProject = projectIndex > 0;
  const hasNextProject = projectIndex < portfolio.projects.length - 1;

  useEffect(() => {
    const next = Math.min(
      Math.max(0, initialCoverIndex),
      Math.max(0, coverVariants.length - 1)
    );
    setActiveCoverIndex(next);
    setActiveImageIndex(0);
    setDetailsOpen(true);
  }, [project.slug, initialCoverIndex, coverVariants.length]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [activeCoverIndex, project.slug]);

  const navigateToProject = useCallback(
    (slug: string) => {
      if (onChangeProject) {
        onChangeProject(slug);
        return;
      }
      router.push(getProjectHref(categorySlug, portfolio.talentSlug, slug));
    },
    [categorySlug, onChangeProject, portfolio.talentSlug, router]
  );

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
      return;
    }
    router.back();
  }, [onClose, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft" && hasPrevProject) {
        navigateToProject(portfolio.projects[projectIndex - 1].slug);
      }
      if (e.key === "ArrowRight" && hasNextProject) {
        navigateToProject(portfolio.projects[projectIndex + 1].slug);
      }
    };
    if (variant === "modal") {
      document.body.style.overflow = "hidden";
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (variant === "modal") {
        document.body.style.overflow = "";
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    handleClose,
    hasNextProject,
    hasPrevProject,
    navigateToProject,
    portfolio.projects,
    projectIndex,
    variant,
  ]);

  const activeImage = galleryImages[activeImageIndex] ?? galleryImages[0];
  const heroImageSrc =
    activeImage?.full ||
    activeImage?.thumb ||
    activeCover?.coverImage ||
    project.coverImage ||
    "";
  const firstName = portfolio.talentName.split(" ")[0];

  const goToPrevProject = () => {
    if (hasPrevProject) navigateToProject(portfolio.projects[projectIndex - 1].slug);
  };

  const goToNextProject = () => {
    if (hasNextProject) navigateToProject(portfolio.projects[projectIndex + 1].slug);
  };

  const shellClass =
    variant === "modal"
      ? "fixed inset-0 z-[200] flex flex-col bg-white"
      : "flex min-h-screen flex-col bg-white";

  return (
    <div className={shellClass}>
      <header className="flex h-16 flex-shrink-0 items-stretch border-b border-gray-200">
        <div className="flex min-w-0 flex-1 items-center gap-3 px-5">
          <Link href="/" className="text-xl font-bold tracking-tight text-brand-blue hover:opacity-90">
            RealEstate Club.
          </Link>
          <div className="h-8 w-px bg-gray-200" />
          <img
            src={portfolio.talentImage}
            alt={portfolio.talentName}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="flex min-w-0 flex-col justify-center">
            <p className="text-sm font-semibold text-gray-900">{portfolio.talentName}</p>
            <p className="text-xs text-gray-500">{portfolio.talentTitle}</p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center border-l border-gray-200 bg-white px-5">
          <button
            type="button"
            className="rounded-md bg-brand-green px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
          >
            Hire {firstName}
          </button>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="flex w-16 shrink-0 items-center justify-center border-l border-gray-200 bg-[#f4f5f5] text-brand-blue transition-colors hover:bg-gray-200"
          aria-label="Close project"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="relative w-2/3 bg-[#e4e5e7]">
          <div className="relative h-full w-full">
            <div className="absolute inset-x-4 top-6 bottom-40 flex items-center justify-center rounded-lg">
              {heroImageSrc ? (
                <img
                  alt={activeImage?.alt || activeCover?.coverAlt || project.title}
                  src={heroImageSrc}
                  loading="eager"
                  decoding="async"
                  className="m-auto max-h-full max-w-full rounded-lg object-contain shadow-sm"
                />
              ) : null}
            </div>

            {galleryImages.length > 0 && (
              <div className="absolute inset-x-4 bottom-6">
                <div className="flex flex-nowrap justify-center overflow-x-auto scrollbar-hide">
                  {galleryImages.map((image, index) => (
                    <button
                      key={`${activeCover?.id ?? "cover"}-g-${index}-${image.thumb || image.full || index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`relative m-2 h-[80px] w-[144px] shrink-0 cursor-pointer overflow-hidden rounded-md bg-gray-500 shadow-md ring-2 transition-all hover:opacity-100 hover:ring-brand-blue ${
                        index === activeImageIndex
                          ? "opacity-100 ring-brand-blue"
                          : "opacity-50 ring-white"
                      }`}
                    >
                      <img
                        alt={image.alt}
                        src={image.thumb || image.full}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="relative w-1/3 bg-white">
          <div className="absolute top-4 z-10 h-4 w-full bg-gradient-to-b from-white to-transparent" />
          <div className="absolute top-4 bottom-20 w-full max-w-full overflow-y-auto p-8 pt-4">
            <div className="relative">
              <div
                className="box-border m-0 w-full gap-2 border-0 border-none bg-transparent p-0 pt-4 text-left lg:pt-6"
                data-state={detailsOpen ? "open" : "closed"}
              >
                <button
                  type="button"
                  onClick={() => setDetailsOpen((o) => !o)}
                  className="heading-xs font-regular mb-4 flex w-full grow cursor-pointer items-start justify-between gap-2 rounded-sm border-0 bg-transparent p-0 text-left text-gray-900 outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/50 lg:mb-6"
                  aria-expanded={detailsOpen}
                  data-state={detailsOpen ? "open" : "closed"}
                >
                  <h3 className="heading-xs font-regular">{project.title}</h3>
                  <div className="h-8 w-8 shrink-0 cursor-pointer rounded-md border-0 bg-brand-blue p-1 text-white shadow-sm hover:bg-brand-blue-darker">
                    <svg
                      viewBox="0 0 512 512"
                      className={`-rotate-90 ${detailsOpen ? "" : "rotate-180"}`}
                      aria-hidden
                    >
                      <path
                        fill="currentColor"
                        d="M294.1 256L167 129c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.3 34 0L345 239c9.1 9.1 9.3 23.7.7 33.1L201.1 417c-4.7 4.7-10.9 7-17 7s-12.3-2.3-17-7c-9.4-9.4-9.4-24.6 0-33.9l127-127.1z"
                      />
                    </svg>
                  </div>
                </button>

                {detailsOpen && (
                  <div
                    data-state="open"
                    className="overflow-hidden duration-300 ease-in-out"
                  >
                    <div className="paragraph-sm font-regular pb-4 text-gray-700 lg:pb-6 lg:paragraph-md">
                      <div className="mb-6" data-testid="portfolio-description">
                        {descriptionSections.map((section, sectionIndex) => (
                          <p
                            key={`${activeCover?.id ?? "cover"}-${sectionIndex}-${section.heading}`}
                            className="mb-4 last:mb-0"
                          >
                            <span className="font-xl text-gray-500">{section.heading}</span>
                            <br />
                            {section.body}
                          </p>
                        ))}
                      </div>

                      <ul className="mb-4 flex flex-wrap gap-2">
                        {project.skills.map((skill) => (
                          <li
                            key={skill}
                            tabIndex={-1}
                            data-testid="skill-tag"
                            className="paragraph-xs inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-xl border-none bg-transparent px-3 py-1 text-gray-700 ring-1 ring-inset ring-gray-500 outline-none"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>

                      <div className="rounded-md bg-brand-blue-lighter px-4 py-4 text-start">
                        <h4 className="paragraph-md font-regular text-black">
                          {activeImage?.alt ?? activeCaption}
                        </h4>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-gray-100 bg-white px-8 py-5">
            <button
              type="button"
              onClick={goToPrevProject}
              disabled={!hasPrevProject}
              className="flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
              Previous
            </button>
            <button
              type="button"
              onClick={goToNextProject}
              disabled={!hasNextProject}
              className="flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline disabled:cursor-not-allowed disabled:opacity-30"
            >
              Next
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailView;

import type {
  PortfolioCoverVariant,
  PortfolioGalleryImage,
  PortfolioProjectDetail,
} from "@/lib/portfolio-data";

export type { PortfolioCoverVariant };

export function createCoverVariantId() {
  return `cover-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function emptyCoverVariant(
  partial?: Partial<PortfolioCoverVariant>
): PortfolioCoverVariant {
  return {
    id: createCoverVariantId(),
    coverImage: "",
    coverAlt: "",
    caption: "",
    descriptionSections: [{ heading: "", body: "" }],
    images: [],
    ...partial,
  };
}

/** True when the project is stored with more than one cover variant (detail UI uses per-variant galleries). */
export function projectHasMultipleStoredCovers(project: PortfolioProjectDetail): boolean {
  return Boolean(project.coverVariants && project.coverVariants.length > 1);
}

/**
 * Gallery for the project detail page: with multiple stored covers, only that variant's images
 * (no fallback to `project.images`, which would repeat the same gallery for every cover).
 */
export function getDetailViewGalleryImages(
  project: PortfolioProjectDetail,
  activeCover: PortfolioCoverVariant | undefined
): PortfolioGalleryImage[] {
  if (!activeCover) return project.images ?? [];
  if (projectHasMultipleStoredCovers(project)) {
    return activeCover.images ?? [];
  }
  const fromVariant = activeCover.images ?? [];
  return fromVariant.length > 0 ? fromVariant : (project.images ?? []);
}

/** Description blocks for the detail panel for the active cover. */
export function getDetailViewDescriptionSections(
  project: PortfolioProjectDetail,
  activeCover: PortfolioCoverVariant | undefined
): { heading: string; body: string }[] {
  if (!activeCover) return project.descriptionSections ?? [];
  if (projectHasMultipleStoredCovers(project)) {
    return activeCover.descriptionSections ?? [];
  }
  const fromVariant = activeCover.descriptionSections ?? [];
  const hasText = fromVariant.some((s) => s.heading.trim() || s.body.trim());
  return hasText ? fromVariant : (project.descriptionSections ?? []);
}

/** Read cover variants from project (new field or legacy single-cover fields). */
export function getProjectCoverVariants(project: PortfolioProjectDetail): PortfolioCoverVariant[] {
  if (project.coverVariants && project.coverVariants.length > 0) {
    return project.coverVariants.map((variant, index) => ({
      ...variant,
      id: variant.id || `legacy-cover-${index}`,
      coverAlt: variant.coverAlt || project.coverAlt || project.title,
      caption: variant.caption ?? project.caption,
      descriptionSections:
        variant.descriptionSections?.length > 0
          ? variant.descriptionSections
          : [{ heading: "", body: "" }],
      images: variant.images ?? [],
    }));
  }

  if (project.coverImage) {
    return [
      {
        id: "legacy-cover-0",
        coverImage: project.coverImage,
        coverAlt: project.coverAlt || project.title,
        caption: project.caption,
        descriptionSections:
          project.descriptionSections?.length > 0
            ? project.descriptionSections
            : [{ heading: "", body: "" }],
        images: project.images ?? [],
      },
    ];
  }

  return [emptyCoverVariant({ coverAlt: project.coverAlt || project.title, caption: project.caption })];
}

/** Parse `?cover=` (0-based) for project detail; clamps to existing variants. */
export function parseInitialCoverIndexFromSearch(
  coverParam: string | string[] | undefined,
  project: PortfolioProjectDetail
): number {
  const raw = Array.isArray(coverParam) ? coverParam[0] : coverParam;
  const parsed = raw != null && raw !== "" ? Number.parseInt(String(raw), 10) : Number.NaN;
  const variants = getProjectCoverVariants(project);
  const max = Math.max(0, variants.length - 1);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.min(parsed, max);
}

/** Ensure editor/state always uses coverVariants while keeping legacy fields in sync. */
export function hydrateProjectCoverVariants(
  project: PortfolioProjectDetail
): PortfolioProjectDetail {
  const coverVariants = getProjectCoverVariants(project);
  const primary = coverVariants[0];
  return {
    ...project,
    moderationStatus: project.moderationStatus ?? "approved",
    hidden: project.hidden ?? false,
    coverVariants,
    coverImage: primary?.coverImage ?? project.coverImage ?? "",
    coverAlt: primary?.coverAlt ?? project.coverAlt ?? project.title,
    caption: primary?.caption ?? project.caption ?? "",
    descriptionSections: primary?.descriptionSections ?? project.descriptionSections ?? [],
    images: primary?.images ?? project.images ?? [],
  };
}

/** Preview strip for one cover variant (category card hover). */
export function getCoverVariantPreviewImageUrls(
  _project: PortfolioProjectDetail,
  variant: PortfolioCoverVariant,
  _variantIndex: number
): string[] {
  const urls = [
    variant.coverImage,
    ...variant.images.map((img) => img.full || img.thumb),
  ].filter(Boolean);
  return Array.from(new Set(urls));
}

/** Flatten all gallery URLs for card hover previews. */
export function getProjectPreviewImageUrls(project: PortfolioProjectDetail): string[] {
  const variants = getProjectCoverVariants(project);
  const fromVariants = variants.flatMap((variant) => [
    variant.coverImage,
    ...variant.images.map((img) => img.full || img.thumb),
  ]);
  const uniqueImages = [
    ...(project.cardPreviewImages ?? []),
    ...fromVariants,
    ...project.images.map((img) => img.full || img.thumb),
    project.coverImage,
  ].filter(Boolean);
  return Array.from(new Set(uniqueImages));
}

export function normalizeProjectForSave(
  project: PortfolioProjectDetail
): PortfolioProjectDetail {
  const coverVariants = getProjectCoverVariants(project).filter(
    (variant) =>
      variant.coverImage ||
      variant.descriptionSections.some((s) => s.heading.trim() || s.body.trim()) ||
      variant.images.some((img) => img.full || img.thumb)
  );

  const variants =
    coverVariants.length > 0
      ? coverVariants
      : [emptyCoverVariant({ coverAlt: project.coverAlt || project.title, caption: project.caption })];

  const primary = variants[0];
  const cardPreviewImages = collectCardPreviewImages(variants, project.cardPreviewImages);

  return {
    ...project,
    moderationStatus: project.moderationStatus ?? "approved",
    hidden: project.hidden ?? false,
    coverVariants: variants,
    coverImage: primary.coverImage,
    coverAlt: primary.coverAlt || project.title,
    caption: primary.caption ?? project.caption,
    descriptionSections: primary.descriptionSections,
    images: primary.images,
    cardPreviewImages,
  };
}

function collectCardPreviewImages(
  variants: PortfolioCoverVariant[],
  existing?: string[]
): string[] | undefined {
  const fromCovers = variants.map((v) => v.coverImage).filter(Boolean);
  const merged = [...(existing ?? []), ...fromCovers].filter(Boolean);
  const unique = Array.from(new Set(merged));
  return unique.length > 0 ? unique.slice(0, 8) : existing;
}

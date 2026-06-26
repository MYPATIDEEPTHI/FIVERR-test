export interface PortfolioGalleryImage {
  alt: string;
  thumb: string;
  full: string;
}

export interface PortfolioDescriptionSection {
  heading: string;
  body: string;
}

export interface PortfolioProjectTitleInput {
  title: string;
  description: string;
}

export interface PortfolioCoverVariant {
  id: string;
  coverImage: string;
  coverAlt: string;
  caption?: string;
  descriptionSections: PortfolioDescriptionSection[];
  images: PortfolioGalleryImage[];
}

export interface PortfolioProjectDetail {
  slug: string;
  title: string;
  coverImage: string;
  coverAlt: string;
  caption: string;
  descriptionSections: PortfolioDescriptionSection[];
  skills: string[];
  images: PortfolioGalleryImage[];
  moderationStatus?: "pending" | "approved" | "rejected";
  hidden?: boolean;
  coverVariants?: PortfolioCoverVariant[];
  cardPreviewImages?: string[];
}

export interface TalentPortfolio {
  talentSlug: string;
  talentName: string;
  talentTitle: string;
  talentImage: string;
  projects: PortfolioProjectDetail[];
}

export interface ProjectDetailPageData {
  portfolio: TalentPortfolio;
  project: PortfolioProjectDetail;
  categorySlug: string;
}

export interface ProjectDetailModalProps {
  portfolio: TalentPortfolio;
  project: PortfolioProjectDetail;
  categorySlug: string;
  onClose: () => void;
  onChangeProject: (projectSlug: string) => void;
}

export interface PortfolioThumb {
  project: PortfolioProjectDetail;
  variant: PortfolioCoverVariant;
  variantIndex: number;
}

export interface TalentPortfolioGalleryProps {
  projects: PortfolioProjectDetail[];
  categorySlug: string;
  talentSlug: string;
}

export interface ProjectDetailViewProps {
  portfolio: TalentPortfolio;
  project: PortfolioProjectDetail;
  categorySlug: string;
  initialCoverIndex?: number;
  onClose?: () => void;
  onChangeProject?: (projectSlug: string) => void;
  variant?: "page" | "modal";
}

export interface ProjectDetailRouteProps {
  categorySlug: string;
  params: Promise<{ slug: string; projectSlug: string }>;
}

export interface ProjectDetailPageServerProps {
  categorySlug: string;
  params: Promise<{ slug: string; projectSlug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export interface Gig {
    id: number;
    slug: string;
    sellerName: string;
    sellerImage: string;
    thumbnail: string;
    isVideo?: boolean;
    title: string;
    rating: number;
    reviews: number | string;
    price: number;
    badge?: string;
    badgeType?: 'choice' | 'pro' | 'level' | 'new' | 'top';
}

export interface SubCategory {
    name: string;
    icon: string;
}

export interface SEOTip {
    tip: string;
    seller: string;
    avatar: string;
}

export interface GigCardProps {
  gig: Gig;
}

export interface RecommendationCarouselProps {
  title: string;
  sellerLink?: {
    name: string;
    href: string;
  };
  gigs: Gig[];
  itemsPerView?: 4 | 5 | 6;
}

export interface SEOTipsProps {
  tips: SEOTip[];
}

export interface SubCategoryCarouselProps {
  subCategories: SubCategory[];
}

export * from "./auth";
export * from "./category";
export * from "./common";
export * from "./dashboard";
export * from "./firebase";
export * from "./hero";
export * from "./onboarding";
export * from "./portfolio";
export * from "./talent";
export * from "./listing";


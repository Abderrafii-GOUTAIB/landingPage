/* ─── Strapi v5 REST response envelope ─── */

export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
  mime: string;
  name: string;
}

/** Single-item response */
export interface StrapiSingle<T> {
  data: T;
  meta: Record<string, unknown>;
}

/** Collection response */
export interface StrapiCollection<T> {
  data: T[];
  meta: {
    pagination: { page: number; pageSize: number; pageCount: number; total: number };
  };
}

/* ─── Content type shapes ─── */

export interface StrapiHero {
  id: number;
  documentId: string;
  eyebrow: string;
  titleFr: string;
  titleFrItalic: string;
  titleAr: string;
  lede: string;
  video1: StrapiMedia | null;
  video2: StrapiMedia | null;
  titleImage: StrapiMedia | null;
  videoDuration: string;
  ratingValue: number;
  ratingCount: number;
  customersCount: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
}

export interface StrapiSiteSetting {
  id: number;
  documentId: string;
  topbarText: string;
  topbarEdition: string;
  whatsappNumber: string;
  brandName: string;
  logo: StrapiMedia | null;
  instagramUrl: string | null;
  tiktokUrl: string | null;
  facebookUrl: string | null;
}

export interface StrapiChapter {
  id: number;
  documentId: string;
  num: string;
  titleFr: string;
  subtitleAr: string;
  descAr: string;
  sortOrder: number;
}

export interface StrapiReel {
  id: number;
  documentId: string;
  name: string;
  badge: string;
  duration: string;
  video: StrapiMedia | null;
  thumbnail: StrapiMedia | null;
  sortOrder: number;
}

export interface StrapiMagazinePhoto {
  id: number;
  documentId: string;
  label: string;
  image: StrapiMedia | null;
  tall: boolean;
  darkText: boolean;
  sortOrder: number;
}

export interface StrapiOffer {
  id: number;
  documentId: string;
  title: string;
  descAr: string;
  price: string;
  originalPrice: string | null;
  discount: string | null;
  priceExtra: string | null;
  isBestValue: boolean;
  isDuo: boolean;
  image: StrapiMedia | null;
  sortOrder: number;
}

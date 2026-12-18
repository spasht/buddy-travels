export type FlagCode =
  | 'AE'
  | 'VN'
  | 'TH'
  | 'MY'
  | 'SG'
  | 'KH'
  | 'OM'
  | 'GE'
  | 'AM'
  | 'ZM'
  | 'KZ'
  | 'CN'
  | 'HK'
  | 'MO'
  | 'MV'
  | 'AZ'
  | 'UZ'
  | 'MU'
  | 'IN'
  | 'ID';

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  category:
    | 'Dubai'
    | 'Vietnam'
    | 'Thailand'
    | 'Singapore'
    | 'Malaysia'
    | 'Cruises'
    | 'CIS & Caucasus'
    | 'Islands'
    | 'India Domestic';
  aspect?: 'wide' | 'tall' | 'square';
}

export interface DestinationConfig {
  slug: string;
  name: string;
  countryName: string;
  region: 'International' | 'Domestic';
  flagCode: FlagCode;
  routePath: string;
  isCruise?: boolean;
  cardDescription: string;
  heroSubtitle: string;
  overview: string[];
  heroImage: string;
  heroAlt: string;
  cardImage: string;
  cardAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  popularAttractions: {
    title: string;
    description: string;
  }[];
  experienceCategories: {
    title: string;
    description: string;
  }[];
  relatedVisaSlug?: string;
  faqs: FAQItem[];
  verificationNotice?: string;
  seo: SEOMetadata;
}

export type VisaFilterCategory =
  | 'All Destinations'
  | 'Visa Assistance'
  | 'Electronic Visa Assistance'
  | 'Pre-Arrival Assistance';

export interface VisaServiceConfig {
  slug: string;
  title: string;
  destinationName: string;
  flagCode: FlagCode;
  routePath: string;
  serviceCategory: string;
  filterCategory: Exclude<VisaFilterCategory, 'All Destinations'>;
  shortDescription: string;
  heroImage: string;
  heroAlt: string;
  overview: string;
  authorizationInfo: string[];
  enquiryProcess: {
    step: number;
    title: string;
    description: string;
  }[];
  importantConsiderations: string[];
  relatedHolidayPath?: string;
  relatedHolidayName?: string;
  faqs: FAQItem[];
  seo: SEOMetadata;
}

export interface TravelServiceConfig {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  routePath: string;
  image: string;
  imageAlt: string;
  iconName: 'Plane' | 'Building2' | 'Compass' | 'FileCheck2' | 'Ship' | 'Globe2';
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  destinationTravelled: string;
  reviewText: string;
  rating?: number;
  customerPhoto?: string;
}

export interface SocialLinkItem {
  platform: 'Instagram' | 'Facebook' | 'YouTube' | 'LinkedIn';
  url: string;
  handle?: string;
  label: string;
}

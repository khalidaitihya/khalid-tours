export type Language = 'en' | 'fr';

export type TourCategory = 'marrakech' | 'daytrips' | 'desert_north' | 'transport_wellness';

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface GalleryImage {
  src: string;
  alt: LocalizedText;
}

export interface ItineraryStep {
  time: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface TourPricing {
  amountEur: number;
  priceType: 'per_person' | 'per_transfer';
  unit: LocalizedText;
  note: LocalizedText;
}

export interface MomoTour {
  id: number;
  slug: LocalizedText;
  whatsappCatalogUrl: string;
  category: TourCategory;
  city: string;
  duration: LocalizedText;
  format: LocalizedText;
  pricing: TourPricing;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  meetingPoint: LocalizedText;
  highlights: {
    en: string[];
    fr: string[];
  };
  included: {
    en: string[];
    fr: string[];
  };
  itinerary: ItineraryStep[];
  primaryImage: GalleryImage;
  gallery: GalleryImage[];
  seo: {
    title: LocalizedText;
    description: LocalizedText;
    keywords: LocalizedText;
  };
}

export type BlogCategory = 'marrakech' | 'desert' | 'daytrips' | 'tips';

export interface BlogSection {
  heading: LocalizedText;
  paragraphs: {
    en: string[];
    fr: string[];
  };
  tip?: LocalizedText;
  image?: GalleryImage;
  figureCaption?: LocalizedText;
}

export interface BlogPost {
  id: number;
  slug: LocalizedText;
  category: BlogCategory;
  publishedAt: string;
  publishedLabel: LocalizedText;
  readMinutes: number;
  title: LocalizedText;
  excerpt: LocalizedText;
  author: string;
  coverImage: GalleryImage;
  sections: BlogSection[];
  relatedTourIds: number[];
  seo: {
    title: LocalizedText;
    description: LocalizedText;
    keywords: LocalizedText;
  };
}

export interface ReviewItem {
  id: number;
  reviewerName: string;
  country: LocalizedText;
  rating: number;
  dateLabel: LocalizedText;
  tourId: number;
  quote: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export type InquiryStatus = 'new' | 'confirmed' | 'completed' | 'cancelled';

export interface WhatsAppInquiry {
  id: string;
  inquiryRef: string;
  tourId: number;
  tourTitle: string;
  travelDate: string;
  guests: number;
  travelType: 'private' | 'small_group';
  estimatedEur: number;
  travelerName: string;
  pickupLocation: string;
  notes: string;
  language: Language;
  status: InquiryStatus;
  partnerName: string;
  commissionEur: number;
  adminNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}



export type EventCategory =
  | 'All'
  | 'Muhurtham & Mandap'
  | 'Haldi & Mehendi'
  | 'Sangeet Night'
  | 'Reception Gala'
  | 'Engagement'
  | 'Hospitality & Feast';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  ceremony: Exclude<EventCategory, 'All'>;
  eventTitle: string;
  eventSlug?: string;
  venue: string;
  description: string;
}

export interface EventExecutionDetail {
  area: string;
  details: string;
}

export interface CompletedEvent {
  id: string;
  slug: string;
  title: string;
  coupleNames: string;
  category: Exclude<EventCategory, 'All'>;
  celebrationSpan: string;
  dateLabel: string;
  venue: string;
  city: string;
  guestCount: number;
  decorTheme: string;
  summary: string;
  coverImage: string;
  gallery: GalleryPhoto[];
  servicesDelivered: string[];
  executionBreakdown: EventExecutionDetail[];
  clientQuote: string;
  clientAuthor: string;
  isCustom?: boolean;
}

export interface WeddingService {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  whatWeDo: string[];
  imageUrl: string;
  highlightMetric: string;
}

export interface WeddingPackage {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  ceremoniesIncluded: string[];
  deliverables: string[];
  featured?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  timeline: string;
  description: string;
  outputs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactDetails {
  brandName: string;
  tagline: string;
  establishedYear: number;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappDisplay: string;
  whatsappHref: string;
  email: string;
  instagram: string;
  officeTitle: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  consultationHours: string;
  serviceAreas: string[];
}

export interface InquirySubmission {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  eventDate: string;
  cityVenue: string;
  eventScope: string;
  estimatedGuests: string;
  message: string;
  submittedAt: string;
}


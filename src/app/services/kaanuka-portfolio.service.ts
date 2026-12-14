import { Injectable, computed, signal } from '@angular/core';
import {
  KAANUKA_COMPLETED_EVENTS,
  KAANUKA_CONTACT,
  KAANUKA_FAQS,
  KAANUKA_PACKAGES,
  KAANUKA_PROCESS,
  KAANUKA_SERVICES,
  KAANUKA_STATS,
} from '../data/kaanuka.data';
import {
  CompletedEvent,
  EventCategory,
  GalleryPhoto,
  InquirySubmission,
} from '../models/kaanuka.models';

const CUSTOM_EVENTS_STORAGE_KEY = 'kaanuka_custom_events_v1';
const INQUIRIES_STORAGE_KEY = 'kaanuka_inquiries_v1';

export interface NewEventInput {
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
  photoDataUrl: string;
  photoCaption: string;
  servicesDelivered: string[];
}

@Injectable({
  providedIn: 'root',
})
export class KaanukaPortfolioService {
  readonly contact = KAANUKA_CONTACT;
  readonly stats = KAANUKA_STATS;
  readonly services = KAANUKA_SERVICES;
  readonly packages = KAANUKA_PACKAGES;
  readonly processSteps = KAANUKA_PROCESS;
  readonly faqs = KAANUKA_FAQS;

  private readonly customEventsSignal = signal<CompletedEvent[]>(this.loadCustomEvents());
  private readonly inquiriesSignal = signal<InquirySubmission[]>(this.loadInquiries());

  readonly completedEvents = computed<CompletedEvent[]>(() => [
    ...this.customEventsSignal(),
    ...KAANUKA_COMPLETED_EVENTS,
  ]);

  readonly allPhotos = computed<GalleryPhoto[]>(() => {
    const photos: GalleryPhoto[] = [];
    for (const evt of this.completedEvents()) {
      for (const item of evt.gallery) {
        photos.push(item);
      }
    }
    return photos;
  });

  readonly inquiries = computed(() => this.inquiriesSignal());

  getEventBySlug(slug: string): CompletedEvent | undefined {
    return this.completedEvents().find((evt) => evt.slug === slug);
  }

  addCustomEvent(input: NewEventInput): CompletedEvent {
    const id = `evt-custom-${Date.now()}`;
    const slugBase = input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const slug = `${slugBase || 'kaanuka-event'}-${Date.now().toString().slice(-4)}`;

    const coverSrc = input.photoDataUrl || 'images/mandap-hero.jpg';
    const newEvent: CompletedEvent = {
      id,
      slug,
      title: input.title.trim(),
      coupleNames: input.coupleNames.trim(),
      category: input.category,
      celebrationSpan: input.celebrationSpan.trim() || 'Signature Wedding Event',
      dateLabel: input.dateLabel.trim() || 'Recent Celebration',
      venue: input.venue.trim(),
      city: input.city.trim(),
      guestCount: Number(input.guestCount) || 250,
      decorTheme: input.decorTheme.trim() || 'Custom Kaanuka Floral & Heritage Theme',
      summary: input.summary.trim(),
      coverImage: coverSrc,
      servicesDelivered:
        input.servicesDelivered.length > 0
          ? input.servicesDelivered
          : ['Custom Stage & Floral Design', 'End-to-End Event Coordination'],
      executionBreakdown: [
        {
          area: 'Design & Styling Executed',
          details: input.decorTheme.trim() || 'Tailored floral and stage architecture delivered on site.',
        },
        {
          area: 'Event Summary',
          details: input.summary.trim(),
        },
      ],
      gallery: [
        {
          id: `ph-custom-${Date.now()}`,
          src: coverSrc,
          title: input.photoCaption.trim() || input.title.trim(),
          ceremony: input.category,
          eventTitle: input.title.trim(),
          eventSlug: slug,
          venue: `${input.venue.trim()}, ${input.city.trim()}`,
          description: input.summary.trim(),
        },
      ],
      clientQuote: 'Executed with signature Kaanuka warmth and precision.',
      clientAuthor: input.coupleNames.trim(),
      isCustom: true,
    };

    const updated = [newEvent, ...this.customEventsSignal()];
    this.customEventsSignal.set(updated);
    this.saveCustomEvents(updated);
    return newEvent;
  }

  removeCustomEvent(id: string): void {
    const updated = this.customEventsSignal().filter((evt) => evt.id !== id);
    this.customEventsSignal.set(updated);
    this.saveCustomEvents(updated);
  }

  submitInquiry(
    payload: Omit<InquirySubmission, 'id' | 'submittedAt'>
  ): InquirySubmission {
    const entry: InquirySubmission = {
      ...payload,
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    const updated = [entry, ...this.inquiriesSignal()];
    this.inquiriesSignal.set(updated);
    this.saveInquiries(updated);
    return entry;
  }

  private loadCustomEvents(): CompletedEvent[] {
    try {
      const raw = localStorage.getItem(CUSTOM_EVENTS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveCustomEvents(events: CompletedEvent[]): void {
    try {
      localStorage.setItem(CUSTOM_EVENTS_STORAGE_KEY, JSON.stringify(events));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  private loadInquiries(): InquirySubmission[] {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveInquiries(inquiries: InquirySubmission[]): void {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }
}


export type Language = "en" | "km";

export type EventCategoryId =
  | "wedding"
  | "engagement"
  | "merit"
  | "housewarming"
  | "wrist-tying"
  | "birthday"
  | "grand-opening";

export type TemplateThemeId =
  | "khmer-royal-gold"
  | "blush-floral-arch"
  | "ivory-lotus-merit"
  | "emerald-house"
  | "festive-celebration";

export interface ScheduleItem {
  id: string;
  timeEn: string;
  timeKm: string;
  titleEn: string;
  titleKm: string;
  descriptionEn?: string;
  descriptionKm?: string;
}

export interface InvitationEvent {
  id: string;
  slug: string;
  category: EventCategoryId;
  templateId: string;
  theme: TemplateThemeId;
  accentColor: string;
  published: boolean;

  // Bilingual titles & hosts
  titleEn: string;
  titleKm: string;
  monogram: string;
  parentsLeftEn: string;
  parentsLeftKm: string;
  parentsRightEn: string;
  parentsRightKm: string;
  hostPrimaryEn: string;
  hostPrimaryKm: string;
  hostSecondaryEn: string;
  hostSecondaryKm: string;

  // Ceremony messaging
  greetingEn: string;
  greetingKm: string;
  ceremonyNoteEn: string;
  ceremonyNoteKm: string;
  thankYouEn: string;
  thankYouKm: string;

  // Date & Venue
  eventDateISO: string;
  displayDateEn: string;
  displayDateKm: string;
  venueNameEn: string;
  venueNameKm: string;
  addressEn: string;
  addressKm: string;
  mapUrl: string;

  // Media & Audio
  musicTitle: string;
  musicUrl: string;
  coverImageUrl: string;
  galleryImages: string[];
  videoUrl: string;

  // KHQR & Digital Gift
  khqrBankName: string;
  khqrAccountName: string;
  khqrAccountNumber: string;
  khqrImageUrl: string;

  // Controls
  enableRsvp: boolean;
  enableWishes: boolean;
  enableKhqr: boolean;
  enableQrPass: boolean;
  customDomain?: string;

  schedule: ScheduleItem[];
  createdAt: string;
  updatedAt: string;
}

export type RsvpStatus = "pending" | "attending" | "declined";
export type GuestSide = "bride" | "groom" | "family" | "vip" | "friend";

export interface Guest {
  id: string;
  eventSlug: string;
  name: string;
  phone: string;
  group: string;
  side: GuestSide;
  rsvpStatus: RsvpStatus;
  pax: number;
  note: string;
  qrToken: string;
  checkedIn: boolean;
  checkedInAt?: string;
  createdAt: string;
}

export interface Wish {
  id: string;
  eventSlug: string;
  guestName: string;
  message: string;
  approved: boolean;
  createdAt: string;
}

export type CurrencyCode = "USD" | "KHR";
export type GiftMethod = "KHQR" | "Cash" | "ABA" | "ACLEDA" | "Wing";

export interface GiftContribution {
  id: string;
  eventSlug: string;
  guestName: string;
  amount: number;
  currency: CurrencyCode;
  method: GiftMethod;
  note: string;
  createdAt: string;
}

export interface TemplatePreset {
  id: string;
  code: string;
  nameEn: string;
  nameKm: string;
  category: EventCategoryId;
  theme: TemplateThemeId;
  accentColor: string;
  styleTag: "Traditional" | "Modern" | "Royal" | "Minimal";
  featuresEn: string[];
  featuresKm: string[];
  previewSlug: string;
}

export interface PricingPlan {
  id: string;
  category: EventCategoryId;
  nameEn: string;
  nameKm: string;
  priceUsd: number;
  popular?: boolean;
  descriptionEn: string;
  descriptionKm: string;
  guestLimit: number;
  photoLimit: number;
  videoLimit: number;
  languagesCount: number;
  featuresEn: string[];
  featuresKm: string[];
}

export interface SiteSettings {
  brandName: string;
  brandKm: string;
  taglineEn: string;
  taglineKm: string;
  supportEmail: string;
  supportPhone: string;
  addressEn: string;
  addressKm: string;
  telegramUrl: string;
  facebookUrl: string;
  adminPin: string;
}

export interface DatabaseSchema {
  events: InvitationEvent[];
  guests: Guest[];
  wishes: Wish[];
  gifts: GiftContribution[];
  templates: TemplatePreset[];
  plans: PricingPlan[];
  settings: SiteSettings;
}

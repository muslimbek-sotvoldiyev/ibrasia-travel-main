export type Lang = "en" | "pl";
export const LANGS: Lang[] = ["en", "pl"];
export type Theme = "light" | "dark";
/** Ikki tilli matn */
export type L = { en: string; pl: string; uz?: string };

export interface Settings {
  brand: string;
  tagline: L;
  phone: string; // ko'rinadigan format
  whatsapp: string; // faqat raqamlar: 48732958338
  email: string;
  telegram: string;
  instagram: string;
  facebook: string;
  address: L;
  /** Google Apps Script / Formspree / istalgan POST endpoint. Bo'sh bo'lsa WhatsApp ochiladi */
  webhookUrl: string;
  currency: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  kicker: L; // UZBEKISTAN · SAMARKAND
  alt: L;
}

export interface Hero {
  eyebrow: L;
  title: L;
  subtitle: L;
  ctaPrimary: L;
  ctaSecondary: L;
  /** Fon video (mp4/webm havolasi). Bo'sh bo'lsa slayd-shou ishlaydi. Vertikal (9:16) video ham bo'ladi. */
  video?: string;
  /** Telefon (vertikal ekran) uchun alohida video — ixtiyoriy */
  videoMobile?: string;
  slides: HeroSlide[];
}

export interface Fact {
  id: string;
  value: string;
  label: L;
}

export interface Day {
  title: L;
  text: L;
  place?: string;
}

export interface Tour {
  id: string; // url slug
  title: L;
  tagline: L;
  summary: L;
  image: string;
  gallery: string[];
  days: number;
  countries: string[];
  route: string[];
  price: string; // bo'sh = "so'rov bo'yicha"
  dates: L; // "Mayo–Oktyabr" yoki bo'sh
  groupSize: string;
  level: L;
  highlights: L[];
  included: L[];
  excluded: L[];
  itinerary: Day[];
  badge?: L;
  featured?: boolean;
}

export interface Place {
  id: string;
  country: "uzbekistan" | "kyrgyzstan";
  name: L;
  subtitle: L;
  text: L;
  image: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: L;
  category: "uzbekistan" | "kyrgyzstan" | "journey";
}

export interface VideoItem {
  id: string;
  title: L;
  /** YouTube / Vimeo havolasi yoki to'g'ridan-to'g'ri .mp4 */
  url: string;
  poster: string;
  /** auto = havola/poster/metadata bo'yicha o'zi aniqlaydi */
  orientation?: "auto" | "portrait" | "landscape";
}

export interface Poster {
  id: string;
  title: L;
  caption: L;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  from: string;
  text: L;
  rating: number;
}

export interface Faq {
  id: string;
  q: L;
  a: L;
}

export interface Why {
  id: string;
  icon: "shield" | "map" | "users" | "heart" | "sparkles" | "clock";
  title: L;
  text: L;
}

export interface Content {
  version: number;
  settings: Settings;
  hero: Hero;
  facts: Fact[];
  posters: Poster[];
  tours: Tour[];
  places: Place[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  why: Why[];
  reviews: Review[];
  faq: Faq[];
}

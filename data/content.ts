export type TagTone = "orange" | "blue" | "pink" | "navy";

export interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string[];
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  tag: string;
  tone: TagTone;
  time: string;
  image: string;
  href: string;
  slug: string;
}

export interface ExploreItem {
  id: number;
  label: string;
  image: string;
  href: string;
}

export interface EventItem {
  id: number;
  day: string;
  month: string;
  datetime: string;
  type: string;
  toneClass: "orange-text" | "pink-text" | "red-text";
  title: string;
  location: string;
  href?: string;
  image?: string;
  excerpt?: string;
}

export interface PlaceItem {
  id: number;
  name: string;
  category: string;
  district: string;
  image: string;
  href?: string;
  tone?: TagTone;
}

export interface VideoItem {
  id: number;
  href: string;
  label: string;
  thumb: string;
}

export interface InstagramItem {
  id: number;
  label: string;
  caption: string;
  image: string;
}

export type NavLink = {
  label: string;
  href: string;
  active?: boolean;
  hasDropdown?: boolean;
  dropdownItems?: Array<{ label: string; href: string }>;
};

export const navLinks: NavLink[] = [
  { label: "Ana Sayfa", href: "/", active: true },
  {
    label: "Haberler",
    href: "/haberler",
    hasDropdown: true,
    dropdownItems: [
      { label: "Son Haberler", href: "/news" },
      { label: "Gündem", href: "/haberler/kategori/gundem" },
      { label: "Spor", href: "/haberler/kategori/spor" },
      { label: "Kültür & Sanat", href: "/haberler/kategori/kultur" },
      { label: "Yaşam", href: "/haberler/kategori/yasam" },
    ],
  },
  {
    label: "Sarıyer'i Keşfet",
    href: "#discover",
    hasDropdown: true,
    dropdownItems: [
      { label: "Mekanlar", href: "#places" },
      { label: "Etkinlikler", href: "#events" },
      { label: "Nöbetçi Eczaneler", href: "#pharmacies" },
      { label: "Sarıyer Life TV", href: "#tv" },
      { label: "Instagram", href: "#instagram" },
    ],
  },
  { label: "Videolar", href: "#tv" },
];

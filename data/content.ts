// Merkezi statik içerik katmanı — tüm görseller yerel /public altında.
// Tüm canlı veri backend /api/v1 üzerinden gelir.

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
}

export interface PlaceItem {
  id: number;
  name: string;
  category: string;
  district: string;
  image: string;
  href?: string;
  /** Etiket rozeti için renk tonu (haber kartlarındaki tone ile aynı: orange|blue|pink|navy) */
  tone?: "orange" | "blue" | "pink" | "navy";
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

const SITE = "";

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "GÜNDEM",
    title: ["Kamera Arkasından", "Emrivaki Fatura:", "Gazetecilik Bu Değil!"],
    description:
      "Sarıyer Life manşeti: kamera arkasında kurulan tezgâh, emrivaki fatura dayatması ve gazeteciliğin ilkelerine dair dosya haber.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/kamera-arkasindan-emrivaki-fatura-gazetecilik-bu-degil/`,
    image: "/images/sariyer/hero-gazetecilik.jpg",
  },
  {
    id: 2,
    eyebrow: "YAŞAM",
    title: ["2026-2027", "Balıkçılık Av", "Sezonu Açıldı"],
    description:
      "İstanbul'da yeni balıkçılık av sezonu açıldı. Sarıyer sahilinde palamut bolluğu tezgâhları şenlendirdi.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/istanbulda-2026-2027-balikcilik-av-sezonu-acildi/`,
    image: "/images/sariyer/balik-sezon.jpg",
  },
  {
    id: 3,
    eyebrow: "SPOR",
    title: ["Kireçburnu’nun", "İkinci Baharı:", "75 Yıllık Çınar"],
    description:
      "75 yıllık çınar yeniden filizlendi. Yaşar Kalender'in hatırası, mahalle ruhu ve Süper Amatör hedefiyle Kireçburnu.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/kirecburnunun-ikinci-bahari/`,
    image: "/images/sariyer/kirecburnu.jpg",
  },
  {
    id: 4,
    eyebrow: "KÜLTÜR",
    title: ["Rumeli Hisarı", "Restorasyonu", "6 Yıldır Bitmedi"],
    description:
      "İBB'nin yürüttüğü Rumeli Hisarı restorasyonu 6 yıldır bitmedi. İşleri azalan çevre esnafı çileden çıktı.",
    ctaLabel: "Haberi Oku",
    ctaHref: "/haberler",
    image: "/images/sariyer/rumeli-hisari.jpg",
  },
  {
    id: 5,
    eyebrow: "GÜNDEM",
    title: ["İETT Otobüsü", "Bariyerlere Çarptı:", "Metreler Kala Durdu"],
    description:
      "Sarıyer'de yokuşta kalan İETT otobüsü bariyerlere çarptı. Evlere metreler kala duran otobüs faciadan döndürdü.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/sariyerde-iett-otobusu-bariyerlere-carpti-evlere-metreler-kala-durdu/`,
    image: "/images/sariyer/iett-otobus.jpg",
  },
  {
    id: 6,
    eyebrow: "SPOR",
    title: ["Sarıyer", "Evinde 3 Puan", "Bıraktı"],
    description:
      "Trendyol 1. Lig 3. haftada Sarıyer, evinde Batman Petrolspor'a 2-1 mağlup oldu. Gol perdesi 37. dakikada açıldı.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/sariyer-batmana-evinde-3-puan-birakti/`,
    image: "/images/sariyer/sariyer-mac.jpg",
  },
  {
    id: 7,
    eyebrow: "YAŞAM",
    title: ["Sarıyer Sahilinde", "Palamut", "Bolluğu"],
    description:
      "Sezonun ilk günlerinde Sarıyer sahilinde palamut bolluğu yaşanıyor. Tezgâhlar doldu, fiyatlar düştü.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/sariyer-sahilinde-palamut-bollugu/`,
    image: "/images/sariyer/palamut.jpg",
  },
  {
    id: 8,
    eyebrow: "TARİH",
    title: ["2 Bin Yıllık", "Pompei Sütunu", "Bakımsızlığa Terk Edildi"],
    description:
      "Sarıyer'deki 2 bin yıllık Pompei Sütunu bakımsızlıktan yok olma tehlikesiyle karşı karşıya.",
    ctaLabel: "Haberi Oku",
    ctaHref: "/haberler",
    image: "/images/sariyer/pompei.jpg",
  },
  {
    id: 9,
    eyebrow: "LEZZET",
    title: ["Sarıyer", "Kanatçısı’nın", "Hikayesi"],
    description:
      "Sarıyer'in efsane lezzet duraklarından Sarıyer Kanatçısı'nın hikayesi — Boğaz'a karşı kanat keyfi.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/sariyer-kanatcisinin-hikayesi/`,
    image: "/images/sariyer/kanatci.jpg",
  },
  {
    id: 10,
    eyebrow: "MEKAN",
    title: ["Köşebaşı İstinye’de", "Unutulmaz", "İftar"],
    description:
      "Ünlü ressam Berfin Uluman'dan Köşebaşı İstinye'de unutulmaz iftar — Sarıyer'de lezzet durakları.",
    ctaLabel: "Haberi Oku",
    ctaHref: `/unlu-ressam-berfin-ulumandan-kosebasi-istinyede-unutulmaz-iftar/`,
    image: "/images/sariyer/kosebasi-iftar.jpg",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Kamera Arkasından Emrivaki Fatura: Gazetecilik Bu Değil!",
    excerpt:
      "Kamera arkasında kurulan tezgâh ve emrivaki fatura dayatması — Sarıyer Life dosyası.",
    tag: "GÜNDEM",
    tone: "orange",
    time: "3 Eylül 2026",
    image: "/images/sariyer/hero-gazetecilik.jpg",
    href: "/haberler/kamera-arkasindan-emrivaki-fatura-gazetecilik-bu-degil",
    slug: "kamera-arkasindan-emrivaki-fatura-gazetecilik-bu-degil",
  },
  {
    id: 2,
    title: "İstanbul’da 2026-2027 balıkçılık av sezonu açıldı",
    excerpt: "Yeni sezonla birlikte Sarıyer sahilinde palamut bolluğu yaşanıyor.",
    tag: "YAŞAM",
    tone: "blue",
    time: "1 Eylül 2026",
    image: "/images/sariyer/balik-sezon.jpg",
    href: "/haberler/istanbulda-2026-2027-balikcilik-av-sezonu-acildi",
    slug: "istanbulda-2026-2027-balikcilik-av-sezonu-acildi",
  },
  {
    id: 3,
    title: "Sarıyer’de İETT otobüsü bariyerlere çarptı: Evlere metreler kala durdu",
    excerpt: "Yokuşta kalan otobüs bariyerlere çarptı, faciadan dönüldü.",
    tag: "GÜNDEM",
    tone: "pink",
    time: "29 Ağustos 2026",
    image: "/images/sariyer/iett-otobus.jpg",
    href: "/haberler/sariyerde-iett-otobusu-bariyerlere-carpti-evlere-metreler-kala-durdu",
    slug: "sariyerde-iett-otobusu-bariyerlere-carpti-evlere-metreler-kala-durdu",
  },
  {
    id: 4,
    title: "Sarıyer, Batman’a evinde 3 puan bıraktı",
    excerpt: "Trendyol 1. Lig 3. hafta: Sarıyer 1-2 Batman Petrolspor.",
    tag: "SPOR",
    tone: "navy",
    time: "24 Ağustos 2026",
    image: "/images/sariyer/sariyer-mac.jpg",
    href: "/haberler/sariyer-batmana-evinde-3-puan-birakti",
    slug: "sariyer-batmana-evinde-3-puan-birakti",
  },
  {
    id: 5,
    title: "Sarıyer sahilinde palamut bolluğu",
    excerpt: "Sezonun ilk günlerinde tezgâhlar palamutla doldu, fiyatlar düştü.",
    tag: "YAŞAM",
    tone: "blue",
    time: "23 Ağustos 2026",
    image: "/images/sariyer/palamut.jpg",
    href: "/haberler/sariyer-sahilinde-palamut-bollugu",
    slug: "sariyer-sahilinde-palamut-bollugu",
  },
  {
    id: 6,
    title: "Kireçburnu’nun ikinci baharı",
    excerpt: "75 yıllık çınar yeniden filizlendi; hedef Süper Amatör.",
    tag: "SPOR",
    tone: "navy",
    time: "25 Ağustos 2026",
    image: "/images/sariyer/kirecburnu.jpg",
    href: "/haberler/kirecburnunun-ikinci-bahari",
    slug: "kirecburnunun-ikinci-bahari",
  },
  {
    id: 7,
    title: "Rumeli Hisarı restorasyonu 6 yıldır bitmedi: esnaf çileden çıktı",
    excerpt: "İBB'nin yürüttüğü restorasyon uzadıkça çevre esnafı kan ağlıyor.",
    tag: "KÜLTÜR",
    tone: "orange",
    time: "Ağustos 2026",
    image: "/images/sariyer/rumeli-hisari.jpg",
    href: "/haberler/rumeli-hisari-restorasyonu-6-yildir-bitmedi",
    slug: "rumeli-hisari-restorasyonu-6-yildir-bitmedi",
  },
  {
    id: 8,
    title: "Sarıyer’de 2 bin yıllık Pompei Sütunu bakımsızlığa terk edildi",
    excerpt: "2 bin yıllık tarih bakımsızlıktan yok olma tehlikesiyle karşı karşıya.",
    tag: "KÜLTÜR",
    tone: "pink",
    time: "Ağustos 2026",
    image: "/images/sariyer/pompei.jpg",
    href: "/haberler/sariyerde-2-bin-yillik-pompei-sutunu-bakimslizga-terk-edildi",
    slug: "sariyerde-2-bin-yillik-pompei-sutunu-bakimslizga-terk-edildi",
  },
];

export const exploreItems: ExploreItem[] = [
  { id: 1, label: "Gezilecek Yerler", image: "/images/sariyer/pompei.jpg", href: "/yerler/mekanlar" },
  { id: 2, label: "Doğa & Plajlar", image: "/images/sariyer/palamut.jpg", href: "/yerler/doga" },
  { id: 3, label: "Tarihi Yerler", image: "/images/sariyer/rumeli-hisari.jpg", href: "/yerler/tarihi" },
  { id: 4, label: "Mekanlar", image: "/images/sariyer/kosebasi-iftar.jpg", href: "/yerler/mekanlar" },
  { id: 5, label: "Mahalleler", image: "/images/sariyer/panorama.jpg", href: "/yerler/genel" },
];

export const eventItems: EventItem[] = [
  {
    id: 1,
    day: "04",
    month: "EYL",
    datetime: "2026-09-04",
    type: "KONSER",
    toneClass: "orange-text",
    title: "Boğaz’da Müzik Akşamı",
    location: "Sarıyer Sahili",
  },
  {
    id: 2,
    day: "07",
    month: "EYL",
    datetime: "2026-09-07",
    type: "SERGİ",
    toneClass: "pink-text",
    title: "Doğadan İlham",
    location: "Emirgan Korusu",
  },
  {
    id: 3,
    day: "12",
    month: "EYL",
    datetime: "2026-09-12",
    type: "ATÖLYE",
    toneClass: "red-text",
    title: "Çocuklar için Doğa Atölyesi",
    location: "Sarıyer Belediyesi",
  },
  {
    id: 4,
    day: "15",
    month: "EYL",
    datetime: "2026-09-15",
    type: "FESTİVAL",
    toneClass: "orange-text",
    title: "Sarıyer’de Kültür Festivali",
    location: "Sarıyer Sahili",
  },
];

export const placeFilters = [
  "Tümü",
  "Restoran",
  "Kahvaltı",
  "Kahve",
  "Manzara",
  "Plaj",
  "Tarihi",
  "Doğa",
] as const;

export const placeItems: PlaceItem[] = [
  {
    id: 1,
    name: "Köşebaşı İstinye",
    category: "Restoran",
    district: "İstinye",
    image: "/images/sariyer/kosebasi-iftar.jpg",
  },
  {
    id: 2,
    name: "Sarıyer Kanatçısı",
    category: "Kahvaltı",
    district: "Sarıyer Merkez",
    image: "/images/sariyer/kanatci.jpg",
  },
  {
    id: 3,
    name: "Sarıyer Sahili",
    category: "Manzara",
    district: "Sarıyer",
    image: "/images/sariyer/palamut.jpg",
  },
  {
    id: 4,
    name: "Kilyos Plajı",
    category: "Plaj",
    district: "Kilyos",
    image: "/images/sariyer/kilyos.webp",
  },
  {
    id: 5,
    name: "Rumeli Hisarı",
    category: "Tarihi",
    district: "Rumeli Hisarı",
    image: "/images/sariyer/rumeli-hisari.jpg",
  },
  {
    id: 6,
    name: "Pompei Sütunu",
    category: "Tarihi",
    district: "Zekeriyaköy",
    image: "/images/sariyer/pompei.jpg",
  },
  {
    id: 7,
    name: "Sarıyer Panorama",
    category: "Doğa",
    district: "Sarıyer",
    image: "/images/sariyer/panorama.jpg",
  },
  {
    id: 8,
    name: "Balık Sezonu Tezgâhları",
    category: "Manzara",
    district: "Tarabya",
    image: "/images/sariyer/balik-sezon.jpg",
  },
];

export const videoItems: VideoItem[] = [
  {
    id: 1,
    href: "https://www.youtube.com/watch?v=uhbhm0xSNSo",
    label: "Kısırkaya Halk Plajı yarın girişe ve yüzmeye kapatıldı",
    thumb:
      "https://i.ytimg.com/vi/uhbhm0xSNSo/hq720.jpg?sqp=-oaymwE2COgCEMoBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhFIFcoZTAP&rs=AOn4CLBJ3mlGRjqITf7OSiZEDUuSNeaiog",
  },
  {
    id: 2,
    href: "https://www.youtube.com/watch?v=3g2Ab8mH-pk",
    label: "Kireçburnu sahilinde sıcak fırtınası, ama akşam dengeler değişiyor!",
    thumb:
      "https://i.ytimg.com/vi/3g2Ab8mH-pk/hq720.jpg?sqp=-oaymwE2COgCEMoBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgB_gmAAtAFigIMCAAQARhNIFcoZTAP&rs=AOn4CLDnKoI4UtWrKUkeuvopb_KOp8Lf9g",
  },
  {
    id: 3,
    href: "https://www.youtube.com/watch?v=V4xrJMTSycA",
    label: "Sarıyerde kısa sürede etkili olan şiddetli fırtına",
    thumb:
      "https://i.ytimg.com/vi/V4xrJMTSycA/hq720.jpg?sqp=-oaymwE2COgCEMoBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgBzgaAAt4DigIMCAAQARhlIGUoZTAP&rs=AOn4CLCUZs1-YtA_Cbo4XwvjniblfDUa1w",
  },
  {
    id: 4,
    href: "https://www.youtube.com/watch?v=z7_lp1WsGZg",
    label: "Belgrad Ormanı için eylem",
    thumb:
      "https://i.ytimg.com/vi/z7_lp1WsGZg/hq720.jpg?sqp=-oaymwE2COgCEMoBSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgBzgaAAt4DigIMCAAQARh_IFYoHDAP&rs=AOn4CLBB6eUOlRGSWuWHAotNpPSSg5GRtw",
  },
  {
    id: 5,
    href: "https://www.youtube.com/watch?v=fHFEel3hdFE",
    label: "CHP İstanbul İl Başkanlığı'nda mutlak butlan eylemi",
    thumb:
      "https://i.ytimg.com/vi/fHFEel3hdFE/hq720.jpg?sqp=-oaymwE2COADEI4CSFXyq4qpAygIARUAAIhCGAFwAcABBvABAfgBzgaAAt4DigIMCAAQARhBIFsocjAP&rs=AOn4CLBmWJYL4Gi4UB_GP68ckIKruJCBpQ",
  },
];

export const instagramItems: InstagramItem[] = [
  { id: 1, label: "Sarıyer sahilinde palamut bolluğu", caption: "Sahilde palamut bolluğu", image: "/images/sariyer/palamut.jpg" },
  { id: 2, label: "Balık sezonu açılışı", caption: "Sezon açıldı", image: "/images/sariyer/balik-sezon.jpg" },
  { id: 3, label: "Rumeli Hisarı restorasyonu", caption: "Hisar'da son durum", image: "/images/sariyer/rumeli-hisari.jpg" },
  { id: 4, label: "Kireçburnu ikinci bahar", caption: "Mahallenin takımı", image: "/images/sariyer/kirecburnu.jpg" },
  { id: 5, label: "Sarıyer maç günü", caption: "Maç günü", image: "/images/sariyer/sariyer-mac.jpg" },
  { id: 6, label: "Pompei Sütunu", caption: "2 bin yıllık tarih", image: "/images/sariyer/pompei.jpg" },
  { id: 7, label: "Kilyos'ta gün batımı", caption: "Kilyos'ta gün batımı", image: "/images/sariyer/kilyos.webp" },
  { id: 8, label: "Sarıyer panorama", caption: "Sarıyer'den kareler", image: "/images/sariyer/panorama.jpg" },
];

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

import { pharmacyItems } from "@/data/pharmacies";

export function getStaticFallback() {
  return {
    heroSlides: heroSlides,
    newsItems: newsItems,
    videoItems: videoItems,
    placeItems: placeItems,
    pharmacyItems: pharmacyItems,
    eventItems: eventItems,
    instagramItems: instagramItems,
    navLinks,
    exploreItems: exploreItems,
    placeFilters: [],
  };
}

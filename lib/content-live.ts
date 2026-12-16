// Sunucu tarafinda calisan canli icerik fetch mantigi.
// Tüm veri `lib/backend.ts` üzerinden backend `/api/v1/*` uçlarından gelir;
// bu modul sadece server component/API route'lardan cagrilir, client bundle'a girmez.

import {
  fetchPosts,
  fetchCategories,
  fetchPharmacies,
  fetchMediaIndex,
  postDate,
  postHtml,
  featuredImageUrl,
  type Post,
  type Category,
  type Pharmacy,
} from "@/lib/backend";
import {
  navLinks, getStaticFallback, type NewsItem, type VideoItem, type HeroSlide,
  type PlaceItem, type EventItem, type InstagramItem, type ExploreItem, type NavLink
} from "@/data/content";

function stripHtml(html: string): string {
  const text = html.replace(/<[^>]*>/g, "");
  return decodeHtmlEntities(text).trim();
}

function decodeHtmlEntities(text: string): string {
  const entities: Record<string, string> = {
    "&#8217;": "'",
    "&#8216;": "'",
    "&#8220;": '"',
    "&#8221;": '"',
    "&#8211;": "–",
    "&#8212;": "—",
    "&nbsp;": " ",
    "&": "&",
    "<": "<",
    ">": ">",
  };
  return text.replace(/&#?\w+;/g, (entity) => entities[entity] || entity);
}

function getToneFromCategory(categoryName: string): "orange" | "blue" | "pink" | "navy" {
  const lower = categoryName.toLowerCase();
  if (lower.includes("gündem") || lower.includes("siyaset") || lower.includes("afis")) return "navy";
  if (lower.includes("spor")) return "blue";
  if (lower.includes("yasam") || lower.includes("yaşam")) return "orange";
  if (lower.includes("roportaj") || lower.includes("yazarlar")) return "pink";
  return "blue";
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

// Kaynak başlık TÜMÜ büyük harfse (yazarın习惯 girdisi) Türkçe kurallarıyla
// normal cümleye çevirir: önce tr lowercase, sonra her kelimenin ilk harfi tr upper.
// Karışık/küçük harfli başlıklara dokunmaz (CSS capitalize zaten kelime başlarını açar).
function normalizeTitleCase(title: string): string {
  const lower = title.toLocaleLowerCase("tr-TR");
  if (title !== title.toLocaleUpperCase("tr-TR") || title === lower) {
    return title; // tümü büyük değil
  }
  return lower
    .split(/\s+/)
    .map((word) => word.replace(/(\p{L})/u, (c) => c.toLocaleUpperCase("tr-TR")))
    .join(" ");
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function getYouTubeThumb(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hq720.jpg`;
}

// Alt kategori ID'leri: parent_id'sine göre çocuk kategoriler
function getChildrenIds(categories: Category[], parentId: number | undefined): number[] {
  if (!parentId) return [];
  return categories.filter((c) => c.parent_id === parentId).map((c) => c.id);
}

export interface LiveContent {
  heroSlides: HeroSlide[];
  newsItems: NewsItem[];
  videoItems: VideoItem[];
  placeItems: PlaceItem[];
  pharmacyItems: Pharmacy[];
  eventItems: EventItem[];
  instagramItems: InstagramItem[];
  exploreItems: ExploreItem[];
  placeFilters: string[];
  navLinks: NavLink[];
}

export async function fetchLiveContent(section?: "news" | "events" | "places" | "explore" | "instagram"): Promise<LiveContent> {
  // 1. Kategorileri FIRST fetch et
  const categories = await fetchCategories();
  const categoryById = new Map(categories.map((c) => [c.id, c]));

  // 2. Bölüm slug'ları (backend kategorileri sabit slug'lara sahip)
  const sectionSlugs = {
    haberler: "haberler",
    gundem: "gundem",
    etkinlikler: "etkinlikler",
    mekanlar: "mekanlar",
    kesfet: "kesfet",
    instagram: "instagram",
  };

  // 3. Her bölüme göre posts filterlemesi
  const sectionLimits = {
    news: 8,
    events: 3,
    places: 12,
    explore: 6,
    instagram: 8,
  };

  // News: tüm yayınlardan çekip mekan/etkinlik/keşfet/instagram kategorili
  // postları client-side dışla; yoksa Son Gelişmeler mekan/etkinlik basar.
  const nonNewsSlugs = ["etkinlikler", "mekanlar", "kesfet", "instagram"];
  const allPosts: Post[] = await fetchPosts({ per_page: 30 });
  const newsPosts: Post[] = allPosts
    .filter((p) => !(p.categories || []).some((c) => nonNewsSlugs.includes(c.slug)))
    .slice(0, sectionLimits.news);

  // Events: etkinlikler kategorisi
  const eventsPosts: Post[] = await fetchPosts({
    per_page: sectionLimits.events,
    category: sectionSlugs.etkinlikler,
  });

  // Places: mekanlar kategorisi
  const placesPosts: Post[] = await fetchPosts({
    per_page: sectionLimits.places,
    category: sectionSlugs.mekanlar,
  });

  // Explore: keşfet kategorisi (mekanlardan ayrı tutulur; aksi halde aynı
  // yerler hem Keşfet'te hem Mekanlar'da duplicate görünür).
  const explorePosts: Post[] = await fetchPosts({
    per_page: sectionLimits.explore,
    category: sectionSlugs.kesfet,
  });

  // Instagram: instagram kategorisi
  const instagramPosts: Post[] = await fetchPosts({
    per_page: sectionLimits.instagram,
    category: sectionSlugs.instagram,
  });

  // 4. Map posts to items using section-mappers
  const { mapEventPost, mapPlacePost, mapExplorePost, mapInstagramPost } = await import("@/lib/section-mappers");

  const mappedNews: NewsItem[] = newsPosts.map((post) => {
    const categoryName = post.categories[0]?.name || "Genel";
    return {
      id: post.id,
      title: normalizeTitleCase(stripHtml(post.title)),
      excerpt: stripHtml(post.excerpt ?? "").substring(0, 150),
      tag: categoryName.toUpperCase(),
      tone: getToneFromCategory(categoryName),
      time: formatDate(postDate(post)),
      image: featuredImageUrl(post) || "/images/sariyer/panorama.jpg",
      href: `/haberler/${post.slug}`,
      slug: post.slug,
    };
  });

  const mappedVideos: VideoItem[] = newsPosts.slice(0, 6).map((post) => {
    const html = postHtml(post);
    const youtubeId = getYouTubeId(`/haberler/${post.slug}`) || getYouTubeId(html);
    return {
      id: post.id,
      href: `/haberler/${post.slug}`,
      label: normalizeTitleCase(stripHtml(post.title)),
      thumb: youtubeId ? getYouTubeThumb(youtubeId) : featuredImageUrl(post) || "/images/sariyer/panorama.jpg",
    };
  });

  const mappedHero: HeroSlide[] = newsPosts.slice(0, 8).map((post, index) => ({
    id: post.id,
    eyebrow: index === 0 ? "MANŞET" : "HABER",
    title: [normalizeTitleCase(stripHtml(post.title)).substring(0, 60)],
    description: stripHtml(post.excerpt ?? "").substring(0, 120),
    ctaLabel: "Haberi Oku",
    ctaHref: `/haberler/${post.slug}`,
    image: featuredImageUrl(post) || "/images/sariyer/hero-gazetecilik.jpg",
  }));

  // 5. placeFilters: mekanlar çocuk kategorileri üzerine build
  const mekanlarChildren = getChildrenIds(
    categories,
    categories.find((c) => c.slug === sectionSlugs.mekanlar)?.id
  );
  const placeFilters = ["Tümü", ...mekanlarChildren.map((id) => categoryById.get(id)?.name || "")].filter(Boolean);

  // 6. eventItems/placeItems/instagramItems/exploreItems mapped from posts
  const mappedEventItems: EventItem[] = eventsPosts.map((post) => mapEventPost(post, categories));
  const mappedPlaceItems: PlaceItem[] = placesPosts.map((post) => mapPlacePost(post, categories));
  const mappedInstagramItems: InstagramItem[] = instagramPosts.map((post) => mapInstagramPost(post));
  const mappedExploreItems: ExploreItem[] = explorePosts.map((post) => mapExplorePost(post, categories));

  // Eczane verisi çekilir; servis hatası yakalanır, sayfanın geri kalanı
  // yaşasın diye boş diziyle devam edilir.
  const pharmacies = await fetchPharmacies();

  return {
    heroSlides: mappedHero,
    newsItems: mappedNews,
    videoItems: mappedVideos,
    placeItems: mappedPlaceItems,
    pharmacyItems: pharmacies,
    eventItems: mappedEventItems,
    instagramItems: mappedInstagramItems,
    exploreItems: mappedExploreItems,
    navLinks: navLinks,
    placeFilters,
  };
}

export async function getAllContent() {
  try {
    await fetchMediaIndex(); // içerikteki WP URL'lerini /storage/... ile eşleştirmek için
    return await fetchLiveContent();
  } catch {
    return getStaticFallback();
  }
}

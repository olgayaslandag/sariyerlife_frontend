// Laravel headless CMS backend veri katmanı.
// Frontend BU katman dışında hiçbir yere veri çekmez; tüm istekler
// backend uç noktalarına gider (yol .env BACKEND_API_URL içinde tanımlı).
//
// Sadece sunucu tarafında (server component / API route) çalışır.

import type { Pharmacy } from "@/data/pharmacies";

// Video item resource
export interface VideoItem {
  id: number;
  href: string;
  title: string;
  datetime: string;
  tone: "orange" | "blue" | "pink" | "navy";
}

export type { Pharmacy };

const BACKEND_URL = process.env.BACKEND_API_URL;

if (!BACKEND_URL) {
  throw new Error("BACKEND_API_URL must be configured in frontend/.env");
}

// Backend yanıt zarfı: { data: ..., meta: { current_page, per_page, total, total_pages } }
interface BackendListMeta {
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

interface BackendListResponse<T> {
  data: T[];
  meta: BackendListMeta;
}

interface BackendItemResponse<T> {
  data: T;
}

class BackendApiError extends Error {
  constructor(
    readonly status: number,
    path: string,
    statusText: string
  ) {
    super(`Backend API error (${path}): ${status} ${statusText}`);
    this.name = "BackendApiError";
  }
}

// Backend PostResource şekli
export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: unknown; // blok dizisi veya html
  locale: string;
  is_featured: boolean;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  author: { id: number; name: string } | null;
  categories: Category[];
  tags: Tag[];
  featured_image: Media | null;
  media: Media[] | null;
  content_html?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  type: "post" | "product";
  parent_id: number | null;
  order: number;
  locale: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  locale: string;
}

export interface Media {
  id: number;
  url: string | null;
  alt_text: string | null;
  name: string | null;
}

// HTML etiketlerini temizler; başlık/özet gibi düz metin gösterim için.
export function stripHtmlSafe(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
}

// Post alan kısayolları — sunucu tarafı mapping için tek kaynak.
export function postDate(post: Post): string {
  return post.published_at || post.created_at || "";
}

export function postHtml(post: Post): string {
  const html = post.content_html ?? (typeof post.content === "string" ? post.content : "");
  // İçerikteki göreli /storage görselleri (ve eski WP dış URL'leri) backend adresiyle mutlaklaştırılır.
  return html
    .replace(/(src|href)="(\/storage\/[^"]+)"/g, (_m, attr, path) => `${attr}="${absoluteMediaUrl(path)}"`)
    .replace(/(src|href)="(https?:\/\/(www\.)?sariyerlife\.com\/wp-content\/uploads\/[^"]+)"/g, (_m, attr, url) => `${attr}="${absoluteMediaUrl(wpUploadToStorage(url))}"`);
}

// Eski WP upload URL'lerini backend /storage yoluna çevirir.
// Import edilen görseller medialibrary'de `/storage/{media_id}/{file_name}` yolunda tutulur;
// içerikteki WP URL'sinin dosya adı (örn. Beyaz-Martilar-...-936x1024.png) ile
// medialibrary kaydındaki `file_name` eşleşirse `/storage/{id}/{file_name}` döner.
// `-936x1024` gibi boyut soneklerini temizleyip eşleştirme yapar; eşleşme yoksa orijinal URL korunur.
const mediaFileIndex: Map<string, string> = new Map();

function normalizeWpFileName(name: string): string {
  return name.replace(/-\d+x\d+(?=\.[a-z]+$)/i, "");
}

export async function fetchMediaIndex(): Promise<void> {
  try {
    // Public `media` endpoint'i yok; post yanıtlarındaki featured_image/media alanlarından indeks kur.
    const res = await backendGet<BackendListResponse<Post>>("posts", { per_page: 200, page: 1 });
    for (const p of res.data) {
      const mediaList: Media[] = [p.featured_image, ...(p.media ?? [])].filter(Boolean) as Media[];
      for (const m of mediaList) {
        if (m.url && m.name) {
          mediaFileIndex.set(normalizeWpFileName(m.name), m.url);
          mediaFileIndex.set(m.name, m.url);
        }
      }
    }
  } catch {
    // Sessiz geç — eşleşme olmazsa orijinal URL korunur
  }
}

function wpUploadToStorage(url: string): string {
  const m = url.match(/\/wp-content\/uploads\/(.+)\/([^/]+)$/);
  if (!m) return url;
  const fileName = m[2];
  const base = normalizeWpFileName(fileName);
  return mediaFileIndex.get(fileName) ?? mediaFileIndex.get(base) ?? url;
}

// Backend göreli yol döndürür (`/storage/...`); burada backend adresiyle
// mutlaklaştırılır. Zaten mutlak gelen URL (örn. YouTube) dokunulmaz.
export function absoluteMediaUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `${BACKEND_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function featuredImageUrl(post: Post): string {
  return absoluteMediaUrl(post.featured_image?.url);
}

async function backendGet<T>(
  path: string,
  params: Record<string, string | number | undefined> = {}
): Promise<T> {
  const url = new URL(`${BACKEND_URL}/api/v1/${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) url.searchParams.set(key, String(value));
  });
  const response = await fetch(url.toString(), {
    next: { revalidate: 300 },
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new BackendApiError(response.status, path, response.statusText);
  }
  return response.json() as Promise<T>;
}

export interface FetchPostsParams {
  per_page?: number;
  page?: number;
  category?: string; // kategori slug
  tag?: string; // etiket slug
  search?: string;
}

export async function fetchPosts(params: FetchPostsParams = {}): Promise<Post[]> {
  const list = await backendGet<BackendListResponse<Post>>("posts", {
    per_page: params.per_page ?? 10,
    page: params.page ?? 1,
    sort: "latest",
    category: params.category,
    tag: params.tag,
    search: params.search,
  });
  return list.data;
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  try {
    // Slug DB'de zaten percent-encoded saklanıyor (emoji vb.); Next.js params
    // URL'den decodeilmiş haliyle gelir, bu yüzden encode etmeden gönderiyoruz.
    const item = await backendGet<BackendItemResponse<Post>>(`posts/${slug}`);
    return item.data;
  } catch (error) {
    if (error instanceof BackendApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  const list = await backendGet<BackendListResponse<Category>>("categories", {
    per_page: 100,
    page: 1,
    type: "post",
  });
  return list.data;
}

export async function fetchTags(): Promise<Tag[]> {
  const list = await backendGet<BackendListResponse<Tag>>("tags", {
    per_page: 100,
    page: 1,
    type: "post",
  });
  return list.data;
}

export async function fetchPharmacies(): Promise<Pharmacy[]> {
  try {
    return await backendGet<Pharmacy[]>("pharmacies");
  } catch {
    return [];
  }
}

// Hava durumu zarfı — backend WeatherController::normalize ile aynı şekil.
export interface WeatherDay {
  date: string;
  dayName: string;
  icon: string;
  condition: string;
  tempMin: number;
  tempMax: number;
  windSpeed: number;
  windDir: string;
  humidity: number;
}

export interface WeatherData {
  district: string;
  fetchedAt: string;
  today: WeatherDay;
  days: WeatherDay[];
}

export async function fetchWeather(): Promise<WeatherData | null> {
  try {
    return await backendGet<WeatherData>("weather");
  } catch {
    return null;
  }
}

export async function fetchVideos(): Promise<VideoItem[]> {
  try {
    const response = await backendGet<{ data: VideoItem[] }>("videos");
    return response.data;
  } catch {
    return [];
  }
}

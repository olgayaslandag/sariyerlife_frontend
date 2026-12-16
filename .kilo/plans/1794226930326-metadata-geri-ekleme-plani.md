# API Durumu + generateMetadata Geri Ekleme Planı (2026-11-09)

## API Durumu (doğrulandı — kod incelemesiyle)

`app/api/wordpress/route.ts` güvenliği düzeltilmiş haliyle **yerinde ve sağlam**:
- `ALLOWED_RESOURCES = ["posts", "categories", "tags", "media"]` whitelist mevcut (satır 5)
- whitelist dışı `resource` → **400** + hata mesajı (satır 22-27)
- `WORDPRESS_USERNAME/PASSWORD` Basic auth tamamen kaldırıldı; public veri auth'suz çekiliyor
- `revalidate: 300` korunuyor

Diğer API rotaları (bu oturumda dokunulmadı, durumları normal):
- `app/api/mock/wordpress` — sadece lokal snapshot'a erişir, auth yok; `mockWpFetch` tanımsız path'lerde boş/dokümante davranış verir (dışarıya veri sızdırma riski yok)
- `app/api/mock/content` — statik fallback JSON
- `app/api/cron/refresh-wordpress` — `CRON_SECRET` korumalı

## 🔴 Regresyon: SEO `generateMetadata` KAYBOLDU

`app/news/` dosyaları 0-byte'a düşunca sıfırdan **orijinal** halleriyle yazıldı; bu esnada eklenen `generateMetadata` fonksiyonları gitti. Kanıt: `grep generateMetadata app/news/` → 0 sonuç.
Dokuz düzeltmeden yalnızca bu madde etkilendi; Hero (`lib/content-live.ts` satır 116 `/news/${slug}`), ScrollAnimations (`typeof window` guard'lı), PharmacySection (`usingStatic` + disclaimer), SiteHeader/Footer (height prop'ları yok), `.gitignore` (`__MACOSX/`) hepsi **yerinde**. Build ve typecheck bu haliyle zaten geçiyor.

## Yapılacak: 4 habere `generateMetadata` geri ekle

### Kritik ders (önceki hatayı tekrarlama)
- WP başlıklarındaki HTML entity'leri `'` `"` `–` gibi **unicode literal'lı Record map** içinde kullanmak JSX parse hatası verdi (build'i bozan asıl şey buydu). Dosyalardaki mevcut `decodeHtmlEntities` artık **zincirleme `.replace()`** tabanlı ve güvenli — **birebir onu kullan, Record map'e geri dönme.**
- `let posts: WordPressPost[] = [];` gibi **try'dan önce initialize et** (TS2454 "used before assigned" hatası tekrarlanmasın).
- Değişken tiplerini açık ver (`WordPressCategory[]`, `{ id: number; name: string; slug: string }[]`); `Awaited<ReturnType<...>>` kullanma (TS18046 "unknown" hatası vermişti).

### Ort kurallar
- `metadataBase` zaten `https://sariyerlife.com` (`app/layout.tsx`); OG `url`'leri **relatif** ver (`/news/...`) — Next metadataBase'e göre çözer.
- `layout.tsx`'teki `title.template: "%s | Sarıyer Life"` varsa detay/kategori/etiket başlıklarında `| Sarıyer Life` **ekli写me** — şablon otomatik uygular. Sabit şablonlu olmayan `/news` listesinde de plain `"Haberler"` yeter.
- `description`: `excerpt.rendered` → `decodeHtmlEntities` → 160 karakter.
- OG görsel: `post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "/images/sariyer/panorama.jpg"`.

### Görev listesi

1. **`app/news/[slug]/page.tsx`** — `generateMetadata({ params })`:
   - `wpFetch<WordPressPost[]>("posts", { slug, per_page: 1, _embed: 1 })` (initialize `[]`, try/catch)
   - Post yoksa `{ title: "Haber Bulunamadı" }` fallback
   - Varsa: `title: decodeHtmlEntities(post.title.rendered)`, `description`, `openGraph: { type: "article", url: \`/news/${post.slug}\`, ... }`, `twitter: { card: "summary_large_image", ... }`
2. **`app/news/page.tsx`** — statik metadata: `title: "Haberler"`, açıklamalı, `openGraph.url: "/news"`.
3. **`app/news/category/[slug]/page.tsx`** — dosyada zaten `getCategory(slug)` var; `generateMetadata` içinde çağır (`await Promise` ile `WordPressCategory | null`), `title: decodeHtmlEntities(category.name)`, `openGraph.url: \`/news/category/${slug}\``.
4. **`app/news/tag/[id]/page.tsx`** — mevcut `getTag` `per_page:1` verip `[0]`'ı dönen yanlış bir implementasyona sahip (id ile filtrelemiyor!). `generateMetadata`'da `wpFetch<{id;name;slug}[]>("tags", { include: tagId })` kullan ya da `per_page` + `id` kontrolü ekle; **aynı hatayı `getTag`'e de yayma — mevcut davranışı bozma, metadata için doğru sorguyu ayrı yaz**. `title: \`Etiket: ${tag.name}\``.

### Doğrulama (implementasyon ajanı)
1. `npm run build` — temiz geçmeli (entity/JSX hatası tekrarlamamalı)
2. `npx tsc --noEmit` — hata olmamalı (`.next/types` bayatsa sil)
3. `curl "http://localhost:3000/api/wordpress?resource=users"` → **400**; `resource=posts` → 200 (canlı doğrulama bu oturumda izin engeline takıldı, implementasyon ajanı yapmalı)
4. Bir haber detayının `<head>`'inde gerçek başlık + `og:title`/`og:image` olmalı (`curl /news/<slug>` çıkışında ara)

### Kapsam dışı
- Pharmacy gerçek API'si, cron'a eczane senkronu (kaynak yok — disclaimer mevcut haliyle kalıyor)
- `/api/wordpress` proxy'nin tamamen kaldırılması (SSR'ye geçiş) — whitelist çözümü kabul edildi
- `getTag`'in mevcut id-filtreleme bug'ının ana sayfada düzeltilmesi (yalnızca metadata için doğru sorgu; ayrı issue olarak not düşülebilir)

# Sarıyer Life — Durum Analizi ve Düzeltme Planı (2026-11-09)

## Mevcut Durum
- Proje: Next.js 15 + React 19 (App Router) — "Sarıyer Life" portalı. `.kilo/rules` altındaki Laravel/PHP kuralları bu repo için **güncel değil**.
- Veri akışı: `sariyerlife.com` WordPress REST → `lib/wordpress.ts` (SSR, revalidate 300) + `/api/wordpress` proxy (client hook) + `USE_MOCK_API` fallback (data/wp snapshot: 746 post, 9 kategori, 100 etiket — son senkron 08.11 22:59).
- Vercel cron: günde 2 kez `/api/cron/refresh-wordpress` (08:00 / 20:00).
- Commit edilmemiş geniş değişiklik kümesi: 19 dosya (+647/−286) + yeni klasörler (`app/api`, `app/news`, `hooks/`, `data/wp`, `ClickPreloader`, `ScrollAnimations`).
- Browser analizi (localhost:3000): sayfa açılıyor, hero slider + haber grid + kategori/etiket sidebar + haber detay + footer çalışıyor. Console'da error yok; tek uyarı: `logo-main.png` aspect-ratio (width/height tek taraflı CSS ile değiştiriliyor).

## Bulgular (öncelik sırasıyla)

### 1. 🔴 Güvenlik: `/api/wordpress` açık proxy + credential sızıntısı riski
`app/api/wordpress/route.ts`: `resource` parametresi whitelist'siz, gelen her path `wp-json/wp/v2/<resource>`'e admin Basic Auth ile forward ediliyor. Dışarıdan `?resource=users` gibi çağrılar yetkili kimlikle yapılabilir; özel/taslak içeriklere ve kullanıcı listesine erişim açılabilir.
**Düzeltme:** `resource`'u `posts|categories|tags|media` ile sınırla; auth header'ını kaldır (public veriyi auth'suz çek) veya proxy'yi tamamen kaldırıp client'ı SSR/ISRG verisiyle besle.

### 2. 🔴 SEO: dinamik metadata yok
Haber detayda başlık "Sarıyer Life | Hayatın İçinden Sarıyer" (browserda doğrulandı). Sadece `app/layout.tsx`'te statik metadata var; `news/[slug]`, `news/category`, `news/tag`, `news/page` için `generateMetadata` yok → 746 haberin tamamı aynı title/description, OG eksik.
**Düzeltme:** `generateMetadata` + OG/canonical ekle.

### 3. 🟠 Hero bayat statik veri, eski siteye gidiyor
`Hero.tsx`, `data/content.ts`'ten hardcoded `heroSlides` kullanıyor; "Haberi Oku" linkleri `https://sariyerlife.com/...` (eski WP) — grid ise iç `/news/[slug]` linkleri veriyor. Tutarlılık ve iç SEO kaybı.
**Düzeltme:** Hero'yu WP verisinden (ilk 5–8 post) besle, linkleri `/news/[slug]` yap.

### 4. 🟠 Nöbetçi eczane bölümü placeholder veri
`data/pharmacies.ts` sahte adres/telefon içeriyor ("No:1", `0212 123 45 67`); `PharmacySection` yalnızca `initialItems` verilmezse bu statik listeyi basıyor. "Tüm Eczaneler" linki `#pharmacies` (kendine) — ölü link. Gerçek nöbetçi API'si bağlı değil.
**Düzeltme:** Gerçek kaynağa bağla ya da "bilgi amacıdır" notu + çalışan link; cron refresh'e dahil et.

### 5. 🟡 UX: hızlı scroll'da `animate-on-scroll` içerikler görünür kalmıyor
Hızlı (instant) scroll'da bazı bölümler opacity-0'da takılı kaldı (ekran görüntülerinde doğrulandı). Yavaş scroll'da düzeliyor.
**Düzeltme:** IntersectionObserver fallback: hedef viewport'a gelmezse/anchor ile atlanırsa `revealed` uygula; `prefers-reduced-motion`'da animasyonu atla.

### 6. 🟡 Küçük: logo aspect-ratio uyarısı + `__MACOSX/` klasörü repoda duruyor
**Düzeltme:** `logo-main.png` CSS'ine `height:auto`; `.gitignore`'a `__MACOSX/` ekle (klasörü temizle).

## Doğrulama
- `npm run lint` && `npm run typecheck` && `npm run build`
- `/api/wordpress?resource=users` → 400 olmalı (whitelist sonrası)
- Haber detayda `<title>` haber başlığı olmalı; `view-source`'da OG meta kontrolü
- Browser'da: hero linklerinin `/news/...` olduğu, hızlı scroll sonrası tüm bölümlerin görünür olduğu doğrulanmalı

## Not
- Bu analiz salt-okunur oturumda yapıldı; uygulama aşaması implementasyon yetkisi olan bir ajanla yürütülmeli.
- Commit edilmemiş değişiklikler henüz review/commit aşamasında değil.

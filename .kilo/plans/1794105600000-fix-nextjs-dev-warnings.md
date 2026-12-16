# Next.js Dev Uyarılarını Giderme Planı

## Hedef
`npm run dev` sırasında `/` sayfasında görünen üç uyarıyı temizlemek:
1. `An empty string ("") was passed to the src attribute` (next/image) — 3 kez
2. `Cross origin request detected from linuxmint.local` — allowedDevOrigins eksik
3. `GET /apple-touch-icon*.png 404` — apple-touch-icon dosyası/metadatası yok

## Mevcut Durum (doğrulandı)
- Mock API katmanı zaten var: `lib/mockWordPress.ts`, `lib/wordpress.ts` (mock delegation), `data/content.ts` (`getStaticFallback` export edildi), `app/api/mock/*`, `.env` + `.env.example`.
- `.env` içinde `USE_MOCK_API=false` → mock kod yolu çalışmıyor; yukarıdaki uyarılar mock implementation ile ilgili **değildir**, önceden mevcut sorunlardır.
- `next.config.ts`: `images.remotePatterns` sadece `i.ytimg.com` ve `sariyerlife.com` içerir; `allowedDevOrigins` tanımlı değil.
- `app/layout.tsx`: `icons: { icon: "/favicon.png" }`; `apple` ikonu tanımlı değil.
- `/public` içinde sadece `favicon.png`, `images/`, `script.js` var; `apple-touch-icon.*` yok.
- `next/image` kullanan home-page bileşenleri: `SiteHeader`, `NewsSection`, `PlacesSection`, `TvSection`, `InstagramSection`, `SiteFooter` (tümü okundu; statik veya boş-olmayan fallback `src` veriyor).

## Kararlar (öneri)
1. **Cross-origin**: `next.config.ts` içinde `allowedDevOrigins: ["localhost", "linuxmint.local"]` ekle (geliştirme makinesi erişimi için). `*.local` çok geniş olduğundan otomatik eklemiyoruz.
2. **apple-touch-icon 404**: `app/layout.tsx` metadata `icons.apple: "/favicon.png"` olarak ayarla; ekstra olarak `/public/apple-touch-icon.png` ve `/public/apple-touch-icon-precomposed.png` kopyası atılabilir (tarayıcı fallback istekleri için).
3. **Empty string src**: boş `src`'nin hangi bileşenden/satırdan çıktığı çalışma anında kesinleştirilir; etkilenen `next/image` kullanımında `src={value || "/images/sariyer/panorama.jpg"}` (var olan fallback kalıbıyla tutarlı) veya `{value && <Image ...>}` koruması eklenir.
4. Mock implementation'a dokunulmaz (`USE_MOCK_API=false` kalır).

## Görevler
1. [ ] `.env` içinde `USE_MOCK_API=false` olduğundan emin olmak (mock yolu devre dışı → uyarılar önceden mevcut).
2. [ ] Empty-src kaynağını pinpoint etmek: `http://localhost:3000` açılıp DevTools → Elements içinde `src=""` olan `img`/`next-image` bulunup bileşen ve satır not edilir.
3. [ ] Boş `src` alanındaki bileşen(ler)de `src={value || "/images/sariyer/panorama.js"}` veya `{value && <Image ...>}` koruması eklenir (NewsSection/PlacesSection/TvSection/InstagramSection adayları).
4. [ ] `next.config.ts` içinde `allowedDevOrigins` eklenir (`localhost`, `linuxmint.local`).
5. [ ] `app/layout.tsx` metadata `icons.apple: "/favicon.png"` eklenir; istenirse `/public/apple-touch-icon.png` (+precomposed) kopyası atılır.
6. [ ] `npm run dev` çalıştırılır; `/` sayfası 200 dönmeli ve üç uyarı da kalkmalı.
7. [ ] `npx tsc --noEmit` ve `npm run build` ile regresyon kontrolü.

## Doğrulama
- `GET /` → `200`, konsolda empty-src / cross-origin / apple-touch-icon uyarısı yok.
- `tsc --noEmit` temiz; `next build` başarılı.
- `USE_MOCK_API=false` kalır; mock test edilebilirlik değişmez.

## Açık Karar / Not
- Empty-src'nin tam bileşeni statik olarak tespit edilemedi (tüm home-page statik verisinde resim var); adım 2 ile pinpoint edilecek ve ona göre tek tek bileşen düzeltilir. Eğer canlı WP akışından gelen `getFeaturedImage` boş string dönüyorsa, zaten `|| "/images/sariyer/panorama.jpg"` fallback'i var; kaynak o değilse ilgili bileşendeki `src` koruma eklenir.

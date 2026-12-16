# Fix: next/image "missing required height property" hatası

## Sorun
`npm run dev` → `GET / 500`. Hata mesajı:
`Error: Image with src "/images/logo-main.png" is missing required "height" property.`

`next/image`, `fill` veya `style` tabanlı layout kullanılmadığında **hem `width` hem `height`** ister. Eksikse render'da exception fırlatır.

## Kök neden (doğrulandı)
- `components/SiteHeader.tsx:27-32` → `width={215}` var, `height` yok.
- `components/SiteFooter.tsx:12-16` → `width={200}` var, `height` yok.
- Bu ikisi aynı logo dosyasını (`/images/logo-main.png`) kullanıyor; header patladığı için footer hatası henüz görünmüyor ama header düzelince aynı hatayı verecek.
- Diğer 8 `<Image>` kullanımı (`TvSection`, `InstagramSection`, `NewsSection`, `PlacesSection`, `app/news/*`) `fill` kullandığı için **sorunlu değil** — dokunma.
- Dosya: `public/images/logo-main.png` = **2071×295 px** (oran ≈ 7.02:1).
- CSS (`app/globals.css:103-104`) zaten `.brand-logo img` / `.footer-logo img` için `width:100%; max-width:215/200px; height:auto; object-fit:contain` uyguluyor → görsel gerçek boyutunu CSS belirliyor, `width/height` prop'ları sadece aspect-ratio için gerekli.

## Yapılacak değişiklikler

### 1. SiteHeader.tsx (satır 27-32)
`width={215}` yanına orana uygun `height` ekle (215 × 295/2071 ≈ 31) ve CSS'in boyutu yönettiğini Next'e bildirmek için inline `style` ver (böylece console'daki aspect-ratio uyarısı da gider):
```tsx
<Image
  src="/images/logo-main.png"
  alt="Sarıyer Life - Hayatın İçinden Sarıyer"
  width={215}
  height={31}
  style={{ width: "100%", height: "auto" }}
  priority
/>
```

### 2. SiteFooter.tsx (satır 12-16)
Aynı şekilde (200 × 295/2071 ≈ 28):
```tsx
<Image
  src="/images/logo-main.png"
  alt="Sarıyer Life - Hayatın İçinden Sarıyer"
  width={200}
  height={28}
  style={{ width: "100%", height: "auto" }}
/>
```

## Karar noktaları / gerekçe
- `height` değeri intrinsic oranla (7.02:1) uyumlu seçildi; CSS `height:auto` olduğu için piksel-tam eşleşme kritik değil, amaç geçerli aspect-ratio + zorunlu prop'u sağlamak.
- Inline `style={{width:"100%",height:"auto"}}` eklenmesi: harici CSS boyutu değiştirdiğinde Next'in çalıştığı "aspect ratio değiştiriliyor" uyarısını (önceki analiz planında not edilmişti) susturur. Zorunlu değil ama temiz sonuç verir. İstenmezse sadece `height` eklemek de hatayı giderir.

## Doğrulama
1. `npm run dev` yeniden başlat, `http://localhost:3000` aç → 500 yerine 200 dönmalı, konsolda Image hatası/uyarısı olmamalı.
2. Header ve footer logosu doğru oranda (bozulmadan, yatay logo) görünmeli.
3. `npx tsc --noEmit` ile tip hatası olmadığını doğrula.

## Kapsam dışı
- `fill` kullanan diğer `Image` bileşenlerine dokunulmaz.
- CSS (`globals.css`) değişmez.

import { type Post, type Category, postDate, postHtml, featuredImageUrl } from "@/lib/backend";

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
    "'": "'",
  };
  return text.replace(/&#?\w+;/g, (entity) => entities[entity] || entity);
}

function mapConvention(text: string): { Konum: string; İlçe: string } {
  const cleaned = stripHtml(text);
  const match = cleaned.match(/^\s*(Konum|İlçe):\s*(.+)$/im);
  if (match) {
    const key = match[1] as "Konum" | "İlçe";
    const value = match[2].trim();
    return { [key]: value, [key === "Konum" ? "İlçe" : "Konum"]: "" } as { Konum: string; İlçe: string };
  }
  return { Konum: "", İlçe: "" };
}

function mapEventPost(post: Post, categories: Category[]): {
  id: number;
  day: string;
  month: string;
  datetime: string;
  type: "KONSER" | "SERGİ" | "ATÖLYE" | "FESTİVAL";
  toneClass: "orange-text" | "pink-text" | "red-text";
  title: string;
  location: string;
  href: string;
} {
  const categoryMap = new Map(
    categories.map((c) => [c.id, c.name.toLocaleUpperCase("tr")])
  );
  const categoryIds: number[] = (post.categories || []).map((c) => c.id);
  let type: "KONSER" | "SERGİ" | "ATÖLYE" | "FESTİVAL" = "KONSER";
  let toneClass: "orange-text" | "pink-text" | "red-text" = "pink-text";

  for (const catId of categoryIds) {
    const catName = categoryMap.get(catId);
    if (catName) {
      const upper = catName.toLocaleUpperCase("tr");
      if (upper === "KONSER") {
        type = "KONSER";
        toneClass = "orange-text";
        break;
      }
      if (upper === "SERGİ") {
        type = "SERGİ";
        toneClass = "pink-text";
        break;
      }
      if (upper === "ATÖLYE") {
        type = "ATÖLYE";
        toneClass = "red-text";
        break;
      }
      if (upper === "FESTİVAL") {
        type = "FESTİVAL";
        toneClass = "orange-text";
        break;
      }
    }
  }

  const date = new Date(postDate(post));
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleDateString("tr-TR", { month: "short" })
    .toLocaleUpperCase("tr");

  const convention = mapConvention(postHtml(post));

  return {
    id: post.id,
    day,
    month,
    datetime: postDate(post),
    type,
    toneClass,
    title: normalizeTitleCase(post.title),
    location: convention.Konum,
    href: "/etkinlikler/" + post.slug,
  };
}

// Kaynak başlık TÜMÜ büyük harfse Türkçe kurallarıyla normal cümleye çevirir;
// karışık/küçük başlıklara dokunmaz.
function normalizeTitleCase(title: string): string {
  const lower = title.toLocaleLowerCase("tr-TR");
  if (title !== title.toLocaleUpperCase("tr-TR") || title === lower) {
    return title;
  }
  return lower
    .split(/\s+/)
    .map((word) => word.replace(/(\p{L})/u, (c) => c.toLocaleUpperCase("tr-TR")))
    .join(" ");
}

function mapPlacePost(post: Post, categories: Category[]): {
  id: number;
  name: string;
  category: string;
  district: string;
  image: string;
  href: string;
  tone: "orange" | "blue" | "pink" | "navy";
} {
  const categoryMap = new Map(
    categories.map((c) => [c.id, c.name.toLocaleUpperCase("tr")])
  );
  const categoryIds: number[] = (post.categories || []).map((c) => c.id);
  let categoryName = "Kahvaltı";

  for (const catId of categoryIds) {
    const catName = categoryMap.get(catId);
    if (catName) {
      const upper = catName.toLocaleUpperCase("tr");
      if (upper.includes("RESTORAN") || upper.includes("KAHFALTI")) {
        categoryName = "Kahvaltı";
        break;
      }
      if (upper.includes("MANZARA")) {
        categoryName = "Manzara";
        break;
      }
      if (upper.includes("PLAJ")) {
        categoryName = "Plaj";
        break;
      }
      if (upper.includes("TAHRI")) {
        categoryName = "Tarihi";
        break;
      }
      if (upper.includes("DOĞA")) {
        categoryName = "Doğa";
        break;
      }
    }
  }

  const convention = mapConvention(postHtml(post));
  const featured = featuredImageUrl(post);

  const toneByCategory: Record<string, "orange" | "blue" | "pink" | "navy"> = {
    "Kahvaltı": "orange",
    "Manzara": "pink",
    "Plaj": "blue",
    "Tarihi": "navy",
    "Doğa": "blue",
  };

  return {
    id: post.id,
    name: normalizeTitleCase(post.title),
    category: categoryName,
    district: convention.İlçe || "",
    image: featured || "/images/sariyer/panorama.jpg",
    href: "/yerler/" + post.slug,
    tone: toneByCategory[categoryName] || "blue",
  };
}

// Keşfet kartları mekan/orman/sahil gibi tema etiketleriyle gösterilir.
// Backend alt kategorisi (tarihi, doga, plaj, manzara...) başlığa çevrilir;
// kategori bilgisi yoksa başlık olduğu gibi kalır.
function mapExplorePost(post: Post, categories?: Category[]): {
  id: number;
  label: string;
  image: string;
  href: string;
} {
  const categoryMap = new Map((categories || []).map((c) => [c.id, c.slug]));
  const slugs = (post.categories || []).map((c) => categoryMap.get(c.id) || "");

  const themeBySlug: Record<string, string> = {
    tarihi: "Tarihi Yerler",
    doga: "Ormanlar & Doğa",
    plaj: "Sahiller & Plajlar",
    manzara: "Boğaz Manzarası",
    restoran: "Lezzet Durakları",
    kahvalti: "Kahvaltı Mekanları",
  };
  const theme = slugs.map((slug) => themeBySlug[slug]).find(Boolean);
  const label = theme || normalizeTitleCase(stripHtml(post.title));

  return {
    id: post.id,
    label,
    image: featuredImageUrl(post) || "/images/sariyer/panorama.jpg",
    href: "/yerler/" + post.slug,
  };
}

function mapInstagramPost(post: Post): {
  id: number;
  label: string;
  caption: string;
  image: string;
} {
  const caption = stripHtml(post.excerpt ?? "");

  return {
    id: post.id,
    label: normalizeTitleCase(post.title),
    caption,
    image: featuredImageUrl(post) || "/images/sariyer/panorama.jpg",
  };
}

export { mapConvention, mapEventPost, mapPlacePost, mapExplorePost, mapInstagramPost };

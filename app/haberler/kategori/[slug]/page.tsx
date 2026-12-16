import { fetchPosts, fetchCategories, featuredImageUrl, postDate, type Post, type Category } from "@/lib/backend";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock } from "lucide-react";
import { notFound } from "next/navigation";

export const revalidate = 300;

async function getCategory(slug: string): Promise<Category | null> {
  try {
    const categories = await fetchCategories();
    return categories.find((c) => c.slug === slug) ?? null;
  } catch {
    return null;
  }
}

async function getPostsByCategory(categorySlug: string): Promise<Post[]> {
  try {
    return await fetchPosts({ per_page: 20, category: categorySlug });
  } catch {
    return [];
  }
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&nbsp;/g, " ")
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">");
}

// Kaynak başlık tümü büyük harfse Türkçe kurallarıyla cümleye çevirir.
function titleCase(text: string): string {
  const lower = text.toLocaleLowerCase("tr-TR");
  if (text !== text.toLocaleUpperCase("tr-TR") || text === lower) return text;
  return lower
    .split(/\s+/)
    .map((w) => w.replace(/(\p{L})/u, (c) => c.toLocaleUpperCase("tr-TR")))
    .join(" ");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    return {
      title: "Kategori Bulunamadı",
    };
  }

  const posts = await getPostsByCategory(category.slug);
  const excerpt = posts.length > 0 ? posts[0].excerpt ?? "" : "";

  return {
    title: decodeHtmlEntities(category.name),
    description: excerpt ? decodeHtmlEntities(excerpt).substring(0, 160) : `${decodeHtmlEntities(category.name)} haberleri`,
    openGraph: {
      type: "website",
      url: `/haberler/kategori/${slug}`,
      title: decodeHtmlEntities(category.name),
      description: excerpt ? decodeHtmlEntities(excerpt).substring(0, 160) : `${decodeHtmlEntities(category.name)} haberleri`,
      images: posts.length > 0 ? featuredImageUrl(posts[0]) || "/images/sariyer/panorama.jpg" : "/images/sariyer/panorama.jpg",
    },
    twitter: {
      card: "summary_large_image",
      title: decodeHtmlEntities(category.name),
      description: excerpt ? decodeHtmlEntities(excerpt).substring(0, 160) : `${decodeHtmlEntities(category.name)} haberleri`,
    },
  };
}

export default async function NewsCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategory(category.slug);

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <Link href="/news" className="btn btn-sm" style={{ color: "var(--navy)", textDecoration: "none", padding: 0, marginBottom: "1.5rem", display: "inline-flex", alignItems: "center", gap: "6px" }}>
        <ArrowLeft size={16} aria-hidden="true" /> Haberler
      </Link>

      <h1 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        {decodeHtmlEntities(category.name)}
      </h1>

      {posts.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Bu kategoride henüz haber bulunmuyor.</p>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
          {posts.map((post) => {
            const image = featuredImageUrl(post);
            return (
              <div className="col" key={post.id}>
                <article className="news-card h-100">
                  {image && (
                    <Link href={`/haberler/${post.slug}`} aria-label={post.title}>
                      <div className="thumb" style={{ position: "relative" }}>
                        <Image
                          src={image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 33vw"
                          style={{ objectFit: "cover" }}
                          loading="lazy"
                        />
                      </div>
                    </Link>
                  )}
                  <div style={{ padding: "10px" }}>
                    <h3 style={{ fontSize: "0.92rem", margin: "0 0 6px", lineHeight: 1.3 }}>
                      <Link href={`/haberler/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                        {titleCase(decodeHtmlEntities(post.title))}
                      </Link>
                    </h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--muted)" }}>
                      <Clock size={12} aria-hidden="true" />
                      <time dateTime={postDate(post)}>
                        {new Date(postDate(post)).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" })}
                      </time>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

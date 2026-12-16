import { fetchPosts, fetchCategories, fetchTags, featuredImageUrl, postDate, type Post, type Category, type Tag } from "@/lib/backend";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock } from "lucide-react";

export const revalidate = 300;

async function getPosts(): Promise<Post[]> {
  try {
    return await fetchPosts({ per_page: 20 });
  } catch {
    return [];
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    return await fetchCategories();
  } catch {
    return [];
  }
}

async function getTags(): Promise<Tag[]> {
  try {
    return (await fetchTags()).slice(0, 12);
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

export async function generateMetadata() {
  const posts = await getPosts();
  const categories = await getCategories();

  if (!posts.length) {
    return {
      title: "Haberler",
    };
  }

  const firstPost = posts[0];
  const excerpt = firstPost.excerpt ? decodeHtmlEntities(firstPost.excerpt) : "";
  const description = excerpt.length > 0 ? excerpt.substring(0, 160) : "Sarıyer'den güncel haberler, etkinlikler ve yaşam rehberi";

  return {
    title: "Haberler",
    description,
    openGraph: {
      type: "website",
      url: "/news",
      title: "Haberler",
      description,
      images: [featuredImageUrl(firstPost) || "/images/sariyer/panorama.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Haberler",
      description,
    },
  };
}

export default async function NewsPage() {
  const [posts, categories, tags] = await Promise.all([getPosts(), getCategories(), getTags()]);
  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  if (!posts.length) {
    return (
      <div className="container" style={{ padding: "3rem 0" }}>
        <h1 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1rem" }}>Haberler</h1>
        <p style={{ color: "var(--muted)" }}>Henüz haber bulunmuyor.</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <h1 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1.5rem" }}>Haberler</h1>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
            {posts.map((post) => {
              const category = post.categories[0] ? categoryMap.get(post.categories[0].id) : null;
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
                        {category && (
                          <>
                            <span aria-hidden="true" style={{ color: "var(--line)" }}>|</span>
                            <Link href={`/haberler/kategori/${category.slug}`} style={{ color: "var(--primary)", textDecoration: "none" }}>
                              {decodeHtmlEntities(category.name)}
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <aside className="news-sidebar">
            <section>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--navy)" }}>
                Kategoriler
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/haberler/kategori/${cat.slug}`}
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 500,
                      color: "var(--navy)",
                      background: "var(--bg-soft)",
                      borderRadius: "999px",
                      padding: "5px 12px",
                      textDecoration: "none",
                    }}
                  >
                    {decodeHtmlEntities(cat.name)}
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--navy)" }}>
                Etiketler
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {tags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/haberler/etiket/${tag.id}`}
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      color: "var(--muted)",
                      border: "1px solid var(--line)",
                      borderRadius: "999px",
                      padding: "4px 11px",
                      textDecoration: "none",
                    }}
                  >
                    {decodeHtmlEntities(tag.name)}
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

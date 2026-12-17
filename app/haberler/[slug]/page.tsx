import type { Metadata } from "next";
import { fetchPostBySlug, fetchPosts, fetchCategories, fetchTags, fetchMediaIndex, featuredImageUrl, postDate, postHtml } from "@/lib/backend";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Tag } from "lucide-react";

export const revalidate = 300;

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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    return {
      title: "Haber Bulunamadı",
    };
  }

  const featuredImage = featuredImageUrl(post);
  const postTitle = titleCase(decodeHtmlEntities(post.title));
  const excerpt = post.excerpt ? decodeHtmlEntities(post.excerpt) : "";

  return {
    title: postTitle,
    description: excerpt.length > 0 ? excerpt.substring(0, 160) : "",
    openGraph: {
      type: "article",
      url: `/haberler/${post.slug}`,
      title: postTitle,
      images: featuredImage ? [featuredImage] : [],
    },
    twitter: {
      card: featuredImage ? "summary_large_image" : "summary",
      title: postTitle,
      ...(featuredImage ? { images: [featuredImage] } : {}),
    },
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await fetchMediaIndex(); // içerikteki WP URL'lerini /storage/... ile eşleştir
  const post = await fetchPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = featuredImageUrl(post);
  const postTitle = titleCase(decodeHtmlEntities(post.title));
  const [relatedPosts, allCategories, tags] = await Promise.all([
    fetchPosts({ per_page: 6 }),
    fetchCategories(),
    fetchTags(),
  ]);

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <Link href="/#news" className="btn btn-sm" style={{ color: "var(--navy)", textDecoration: "none", padding: 0, marginBottom: "1.5rem", display: "inline-flex", alignItems: "center", gap: "6px" }}>
        <ArrowLeft size={16} aria-hidden="true" /> Haberler
      </Link>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <article>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.25, marginBottom: "0.75rem" }}>
              {postTitle}
            </h1>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", color: "var(--muted)", fontSize: "14px", flexWrap: "wrap", alignItems: "center" }}>
              <time dateTime={postDate(post)}>
                {new Date(postDate(post)).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
              </time>
              {post.categories.length > 0 && (
                <>
                  <span aria-hidden="true" style={{ color: "var(--line)" }}>|</span>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <Tag size={14} aria-hidden="true" />
                    {post.categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/haberler/kategori/${cat.slug}`}
                        style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 500 }}
                      >
                        {decodeHtmlEntities(cat.name)}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {featuredImage && (
              <div style={{ position: "relative", width: "100%", maxHeight: "480px", marginBottom: "2rem", borderRadius: "8px", overflow: "hidden" }}>
                <Image
                  src={featuredImage}
                  alt={post.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}

            <div
              dangerouslySetInnerHTML={{ __html: postHtml(post) }}
              style={{ lineHeight: 1.8, fontSize: "17px" }}
            />
          </article>
        </div>

        <div className="col-12 col-lg-4">
          <aside className="news-sidebar">
            <section>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--navy)" }}>
                Son Haberler
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {relatedPosts.map((relatedPost) => {
                  const relatedImage = featuredImageUrl(relatedPost);
                  return (
                    <Link
                      key={relatedPost.id}
                      href={`/haberler/${relatedPost.slug}`}
                      style={{ display: "flex", gap: "0.75rem", textDecoration: "none", color: "inherit" }}
                    >
                      {relatedImage && (
                        <div style={{ width: "72px", height: "72px", borderRadius: "6px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                          <Image
                            src={relatedImage}
                            alt={relatedPost.title}
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="72px"
                          />
                        </div>
                      )}
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: "0.88rem", fontWeight: 600, lineHeight: 1.4, marginBottom: "0.3rem", color: "var(--ink)" }}>
                          {decodeHtmlEntities(relatedPost.title)}
                        </h4>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "var(--muted)" }}>
                          <Clock size={12} aria-hidden="true" />
                          {new Date(postDate(relatedPost)).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" })}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--navy)" }}>
                Kategoriler
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {allCategories.map((cat) => (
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
                {tags.map((tag: { id: number; name: string }) => (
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
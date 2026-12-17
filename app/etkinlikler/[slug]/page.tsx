import type { Metadata } from "next";
import { fetchPostBySlug, fetchPosts, fetchMediaIndex, featuredImageUrl, postDate, postHtml } from "@/lib/backend";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";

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

function titleCase(text: string): string {
  const lower = text.toLocaleLowerCase("tr-TR");
  if (text !== text.toLocaleUpperCase("tr-TR") || text === lower) return text;
  return lower
    .split(/\s+/)
    .map((w) => w.replace(/(\p{L})/u, (c) => c.toLocaleUpperCase("tr-TR")))
    .join(" ");
}

function extractLocation(html: string): string {
  const text = html.replace(/<[^>]*>/g, "");
  const match = text.match(/^\s*(Konum|İlçe):\s*(.+)$/im);
  return match ? match[2].trim() : "";
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    return { title: "Etkinlik Bulunamadı" };
  }

  const featuredImage = featuredImageUrl(post);
  const postTitle = titleCase(decodeHtmlEntities(post.title));
  const excerpt = post.excerpt ? decodeHtmlEntities(post.excerpt) : "";

  return {
    title: postTitle,
    description: excerpt.length > 0 ? excerpt.substring(0, 160) : "",
    openGraph: {
      type: "article",
      url: `/etkinlikler/${post.slug}`,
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

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await fetchMediaIndex();
  const post = await fetchPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = featuredImageUrl(post);
  const postTitle = titleCase(decodeHtmlEntities(post.title));
  const html = postHtml(post);
  const location = extractLocation(html);
  const relatedEvents = (await fetchPosts({ per_page: 6, category: "etkinlikler" }))
    .filter((p) => p.slug !== post.slug)
    .slice(0, 4);

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <Link
        href="/#events"
        className="btn btn-sm"
        style={{ color: "var(--navy)", textDecoration: "none", padding: 0, marginBottom: "1.5rem", display: "inline-flex", alignItems: "center", gap: "6px" }}
      >
        <ArrowLeft size={16} aria-hidden="true" /> Etkinlikler
      </Link>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <article>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.25, marginBottom: "0.75rem" }}>
              {postTitle}
            </h1>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", color: "var(--muted)", fontSize: "14px", flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Calendar size={14} aria-hidden="true" />
                <time dateTime={postDate(post)}>
                  {new Date(postDate(post)).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
                </time>
              </span>
              {location && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <MapPin size={14} aria-hidden="true" />
                  {location}
                </span>
              )}
            </div>

            {featuredImage && (
              <div style={{ position: "relative", width: "100%", maxHeight: "480px", marginBottom: "2rem", borderRadius: "8px", overflow: "hidden" }}>
                <Image src={featuredImage} alt={post.title} fill style={{ objectFit: "cover" }} />
              </div>
            )}

            <div dangerouslySetInnerHTML={{ __html: html }} style={{ lineHeight: 1.8, fontSize: "17px" }} />
          </article>
        </div>

        <div className="col-12 col-lg-4">
          <aside className="news-sidebar">
            <section>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--navy)" }}>
                Diğer Etkinlikler
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {relatedEvents.map((related) => {
                  const relatedImage = featuredImageUrl(related);
                  return (
                    <Link
                      key={related.id}
                      href={`/etkinlikler/${related.slug}`}
                      style={{ display: "flex", gap: "0.75rem", textDecoration: "none", color: "inherit" }}
                    >
                      {relatedImage && (
                        <div style={{ width: "72px", height: "72px", borderRadius: "6px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                          <Image src={relatedImage} alt={related.title} fill style={{ objectFit: "cover" }} sizes="72px" />
                        </div>
                      )}
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: "0.88rem", fontWeight: 600, lineHeight: 1.4, marginBottom: "0.3rem", color: "var(--ink)" }}>
                          {decodeHtmlEntities(related.title)}
                        </h4>
                        <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                          {new Date(postDate(related)).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" })}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
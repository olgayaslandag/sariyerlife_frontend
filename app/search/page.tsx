import { fetchPosts, featuredImageUrl, postDate, stripHtmlSafe, type Post } from "@/lib/backend";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Search } from "lucide-react";

export const revalidate = 60;

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const term = (q ?? "").trim();
  return {
    title: term ? `"${term}" için sonuçlar` : "Arama",
    description: "Sarıyer Life içeriklerinde arama yapın.",
  };
}

async function searchPosts(term: string): Promise<Post[]> {
  if (!term) {
    return [];
  }
  try {
    return await fetchPosts({ per_page: 30, search: term });
  } catch {
    return [];
  }
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const term = (q ?? "").trim();
  const posts = await searchPosts(term);

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "0.85rem",
          color: "var(--muted)",
          textDecoration: "none",
          marginBottom: "1rem",
        }}
      >
        <ArrowLeft size={14} aria-hidden="true" /> Ana sayfa
      </Link>

      <h1 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        {term ? (
          <>
            <Search size={22} aria-hidden="true" style={{ verticalAlign: "-3px", marginRight: "8px" }} />
            “{term}” için {posts.length} sonuç
          </>
        ) : (
          "Arama"
        )}
      </h1>

      {!term ? (
        <p style={{ color: "var(--muted)" }}>
          Üstteki arama simgesine basıp bir kelime yazın; başlık ve özetlerde ararız.
        </p>
      ) : posts.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>“{term}” ile eşleşen içerik bulunamadı.</p>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
          {posts.map((post) => {
            const image = featuredImageUrl(post);
            const title = stripHtmlSafe(post.title);
            return (
              <div className="col" key={post.id}>
                <article className="news-card h-100">
                  {image && (
                    <Link href={`/haberler/${post.slug}`} aria-label={title}>
                      <div className="thumb" style={{ position: "relative" }}>
                        <Image
                          src={image}
                          alt={title}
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
                        {title}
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

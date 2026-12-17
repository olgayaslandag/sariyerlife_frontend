import type { Metadata } from "next";
import { fetchPosts, fetchCategories, fetchPostBySlug, fetchMediaIndex, featuredImageUrl, postDate, postHtml, type Category } from "@/lib/backend";
import KesfetList from "@/components/KesfetList";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Tag } from "lucide-react";

export const revalidate = 300;

async function getCategory(slug: string): Promise<Category | null> {
  const categories = await fetchCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}

async function getPostsByCategory(categorySlug: string) {
  return fetchPosts({ per_page: 20, category: categorySlug });
}

// "Konum:/İlçe:" satırını içerikten çıkarır.
function extractLocation(html: string): string {
  const text = html.replace(/<[^>]*>/g, "");
  const match = text.match(/^\s*(Konum|İlçe):\s*(.+)$/im);
  return match ? match[2].trim() : "";
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (category) {
    return {
      title: `${category.name} — Sarıyer'i Keşfet`,
      description: `Sarıyer'de ${category.name.toLowerCase()} rehberi.`,
    };
  }

  const post = await fetchPostBySlug(slug);
  if (!post) {
    return { title: "Bulunamadı" };
  }

  const image = featuredImageUrl(post);
  return {
    title: post.title,
    description: (post.excerpt ?? "").substring(0, 160),
    openGraph: {
      type: "article",
      url: `/yerler/${post.slug}`,
      title: post.title,
      images: image ? [image] : [],
    },
  };
}

export default async function YerlerSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Aynı URL iki işi görür: kategori tanıtımı (/yerler/tarihi) ve tek yer detayı (/yerler/pompei-sutunu).
  const category = await getCategory(slug);
  if (category) {
    const posts = await getPostsByCategory(category.slug);
    return (
      <div className="container" style={{ padding: "3rem 0" }}>
        <span className="eyebrow">SARIYER'İ KEŞFET</span>
        <h1 style={{ fontSize: "1.6rem", fontWeight: 700, margin: "6px 0 1.5rem" }}>
          {category.name}
        </h1>
        <KesfetList posts={posts} />
      </div>
    );
  }

  await fetchMediaIndex();
  const post = await fetchPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const image = featuredImageUrl(post);
  const html = postHtml(post);
  const location = extractLocation(html);

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <Link
        href="/#explore"
        className="btn btn-sm"
        style={{ color: "var(--navy)", textDecoration: "none", padding: 0, marginBottom: "1.5rem", display: "inline-flex", alignItems: "center", gap: "6px" }}
      >
        <ArrowLeft size={16} aria-hidden="true" /> Sarıyer'i Keşfet
      </Link>

      <article style={{ maxWidth: "760px" }}>
        <span className="eyebrow">SARIYER'İ KEŞFET</span>
        <h1 style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.25, margin: "6px 0 0.75rem" }}>
          {post.title}
        </h1>

        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", color: "var(--muted)", fontSize: "14px", flexWrap: "wrap", alignItems: "center" }}>
          <time dateTime={postDate(post)}>
            {new Date(postDate(post)).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
          </time>
          {location && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <MapPin size={14} aria-hidden="true" />
              {location}
            </span>
          )}
          {post.categories.length > 0 && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Tag size={14} aria-hidden="true" />
              {post.categories.map((cat) => cat.name).join(", ")}
            </span>
          )}
        </div>

        {image && (
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10", marginBottom: "2rem", borderRadius: "8px", overflow: "hidden" }}>
            <Image src={image} alt={post.title} fill style={{ objectFit: "cover" }} priority />
          </div>
        )}

        <div dangerouslySetInnerHTML={{ __html: html }} style={{ lineHeight: 1.8, fontSize: "17px" }} />
      </article>
    </div>
  );
}
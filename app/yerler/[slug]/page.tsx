import { fetchPosts, fetchCategories, type Category } from "@/lib/backend";
import KesfetList from "@/components/KesfetList";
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

async function getPostsByCategory(categorySlug: string) {
  try {
    return await fetchPosts({ per_page: 20, category: categorySlug });
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    return { title: "Başlık Bulunamadı" };
  }

  return {
    title: `${category.name} — Sarıyer'i Keşfet`,
    description: `Sarıyer'de ${category.name.toLowerCase()} rehberi.`,
  };
}

export default async function KesfetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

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

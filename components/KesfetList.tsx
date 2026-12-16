import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { Post } from "@/lib/backend";
import { postDate, featuredImageUrl } from "@/lib/backend";

// Kaynak başlık tümü büyük harfse Türkçe kurallarıyla cümleye çevirir.
function titleCase(text: string): string {
  const lower = text.toLocaleLowerCase("tr-TR");
  if (text !== text.toLocaleUpperCase("tr-TR") || text === lower) return text;
  return lower
    .split(/\s+/)
    .map((w) => w.replace(/(\p{L})/u, (c) => c.toLocaleUpperCase("tr-TR")))
    .join(" ");
}

interface Props {
  posts: Post[];
}

// Keşfet kart listesi — haber listelerinden farklıdır: görsel öne çıkar,
// başlık altta ve5'erli ızgara. Bu component bilinçli olarak ayrı dosyadadır;
// tasarım değişiklikleri buradan yapılır, rota/veri katmanı değişmez.
export default function KesfetList({ posts }: Props) {
  if (!posts.length) {
    return <p style={{ color: "var(--muted)" }}>Bu başlıkta henüz içerik bulunmuyor.</p>;
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
      {posts.map((post) => {
        const image = featuredImageUrl(post);
        return (
          <div className="col" key={post.id}>
            <Link
              href={`/haberler/${post.slug}`}
              style={{
                display: "block",
                borderRadius: "10px",
                overflow: "hidden",
                position: "relative",
                aspectRatio: "3 / 4",
                color: "#fff",
              }}
            >
              {image && (
                <Image
                  src={image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 991px) 50vw, 20vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              )}
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(transparent 45%, rgba(0,0,0,0.8))",
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  position: "absolute",
                  left: 12,
                  right: 12,
                  bottom: 12,
                  zIndex: 1,
                  fontWeight: 600,
                  lineHeight: 1.3,
                  fontSize: "0.95rem",
                }}
              >
                {titleCase(post.title)}
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "12px",
                    fontWeight: 400,
                    opacity: 0.85,
                    marginTop: "4px",
                  }}
                >
                  <Clock size={12} aria-hidden="true" />
                  {new Date(postDate(post)).toLocaleDateString("tr-TR", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}

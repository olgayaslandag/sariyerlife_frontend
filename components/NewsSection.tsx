import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import SectionHead from "./SectionHead";
import type { NewsItem } from "@/data/content";

interface Props {
  initialItems: NewsItem[];
}

export default function NewsSection({ initialItems }: Props) {
  const items = initialItems;

  if (items.length === 0) return null;

  return (
    <section className="section" id="news">
      <div className="container">
        <div className="news-header-animate">
        <SectionHead
          title="Son Gelişmeler"
          subtitle="Sarıyer'den en son haberler"
          linkLabel="Tüm Haberler"
          linkHref="/haberler"
        />
        </div>
        {/* Bootstrap grid: mobil 1, tablet 2, masaüstü 4 sütun */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 animate-stagger">
          {items.map((item) => (
            <div className="col" key={item.id}>
            <article className="news-card h-100">
              <Link href={item.href} aria-label={item.title}>
                <div className="thumb" style={{ position: "relative" }}>
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 25vw"
                      style={{ objectFit: "cover" }}
                      loading="lazy"
                    />
                  )}
                  <span className={`tag ${item.tone}`}>{item.tag}</span>
                </div>
              </Link>
              <h3>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <p>{item.excerpt}</p>
              <div className="meta">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <Clock size={14} aria-hidden="true" /> {item.time}
                </span>
                <Link href={item.href} className="read-more">
                  Devamı <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

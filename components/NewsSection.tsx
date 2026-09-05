import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import SectionHead from "./SectionHead";
import BookmarkButton from "./BookmarkButton";
import { newsItems } from "@/data/content";

export default function NewsSection() {
  return (
    <section className="section" id="news">
      <div className="container">
        <SectionHead
          title="Son Gelişmeler"
          subtitle="Sarıyer'den en son haberler"
          linkLabel="Tüm Haberler"
          linkHref="#news"
        />
        {/* Bootstrap grid: mobil 1, tablet 2, masaüstü 4 sütun */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
          {newsItems.map((item) => (
            <div className="col" key={item.id}>
            <article className="news-card h-100">
              <Link href={item.href} aria-label={item.title}>
                <div className="thumb" style={{ position: "relative" }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    loading="lazy"
                  />
                  <span className={`tag ${item.tone}`}>{item.tag}</span>
                </div>
              </Link>
              <h3>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <p>{item.excerpt}</p>
              <div className="meta">
                <FontAwesomeIcon icon={faClock} /> &nbsp;{item.time}
                <span style={{ float: "right" }}>
                  <BookmarkButton />
                </span>
              </div>
            </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ExploreItem } from "@/data/content";

interface Props {
  initialItems: ExploreItem[];
}

export default function DiscoverSection({ initialItems }: Props) {
  const items = initialItems;

  if (items.length === 0) return null;

  return (
    <section className="discover animate-on-scroll" id="discover">
      {/* Bootstrap grid: metin + kartlar */}
      <div className="container">
        <div className="row align-items-center g-4 animate-pair">
        <div className="col-12 col-lg-3 animate-slide-left">
          <span className="eyebrow">
             KEŞFET <ArrowRight size={16} aria-hidden="true" />
          </span>
          <h2>Sarıyer'i Keşfet</h2>
          <p>
            Boğaz'ın eşsiz manzaraları, tarihi dokusu, doğal güzellikleri ve
            benzersiz yaşam kültürüyle Sarıyer'i keşfedin.
          </p>
          <Link className="btn btn-sm btn-dark" href="#places">
             Tüm Rehberi Gör&nbsp; <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="col-12 col-lg-9 animate-slide-right">
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-2 animate-stagger">
          {items.map((item, i) => (
            <div className="col" key={item.id}>
            <Link
              href={item.href}
              className={`explore e${i + 1}`}
              style={{
                backgroundImage: item.image
                  ? `linear-gradient(transparent, #000b), url('${item.image}')`
                  : "linear-gradient(transparent, #000b)",
              }}
            >
              {item.label}
            </Link>
            </div>
          ))}
        </div>
        </div>
        </div>
      </div>
    </section>
  );
}

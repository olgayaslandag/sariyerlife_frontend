"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, LayoutGrid, Image as ImageIcon, MapPin, GlassWater, Coffee, Users, UtensilsCrossed } from "lucide-react";
import SectionHead from "./SectionHead";
import BookmarkButton from "./BookmarkButton";
import { placeFilters, placeItems } from "@/data/content";

const filterIcons = [
  LayoutGrid,
  UtensilsCrossed,
  Coffee,
  Coffee,
  ImageIcon,
  GlassWater,
  Users,
  ShoppingBag,
];

export default function PlacesSection() {
  const [active, setActive] = useState<string>("Tümü");

  const filtered = useMemo(() => {
    if (active === "Tümü") return placeItems;
    // Eski sitede filtre sadece görseldi; artık gerçekten filtreliyor.
    // Kategori birebir eşleşmezse (örn. "Gece Hayatı") tüm liste korunur.
    const hit = placeItems.filter((p) => p.category === active);
    return hit.length > 0 ? hit : placeItems;
  }, [active]);

  return (
    <section className="places animate-on-scroll" id="places">
      <div className="container">
        <SectionHead
          title="Sarıyer'de Nereye Gidilir?"
          subtitle="Lezzet durakları, manzaralı mekanlar ve daha fazlası..."
          linkLabel="Tüm Mekanlar"
          linkHref="#places"
        />
        <div className="filters" role="tablist" aria-label="Mekan kategorileri">
          {placeFilters.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={active === label}
              className={active === label ? "selected" : undefined}
              onClick={() => setActive(label)}
            >
               {filterIcons[i % filterIcons.length] && (() => {
                 const Icon = filterIcons[i % filterIcons.length];
                 return <Icon size={16} aria-hidden="true" />;
               })()}
              &nbsp; {label}
            </button>
          ))}
        </div>
        {/* Bootstrap grid: mobil 1, tablet 2, masaüstü 4 sütun */}
        <div className="place-grid row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 animate-stagger">
          {filtered.map((place) => (
            <div className="col" key={place.id}>
            <article className="h-100">
              <Link href="#places" aria-label={place.name}>
                <div className="place-img" style={{ position: "relative" }}>
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    loading="lazy"
                  />
                </div>
              </Link>
              <h3>
                <Link href="#places">{place.name}</Link>
              </h3>
              <span>{place.category}</span>
              <small>
                <span className="location-text">
                   <MapPin size={14} aria-hidden="true" /> {place.district}
                </span>
                <BookmarkButton />
              </small>
            </article>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p style={{ color: "#6f7c84" }}>
            Bu kategoride mekan bulunamadı.{" "}
            <button
              type="button"
              className="btn btn-sm btn-dark"
              onClick={() => setActive("Tümü")}
            >
               Tümünü göster <ArrowRight size={16} aria-hidden="true" />
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

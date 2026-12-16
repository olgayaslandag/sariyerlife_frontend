"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, LayoutGrid, Image as ImageIcon, MapPin, GlassWater, Coffee, Users, UtensilsCrossed } from "lucide-react";
import SectionHead from "./SectionHead";
import { placeItems as staticPlaceItems, PlaceItem } from "@/data/content";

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

interface Props {
  initialItems?: PlaceItem[];
  initialFilters?: string[];
}

export default function PlacesSection({ initialItems, initialFilters }: Props = {}) {
  const [active, setActive] = useState<string>(initialFilters?.[0] || "Tümü");

  const items = initialItems && initialItems.length > 0 ? initialItems : staticPlaceItems;
  const filters = initialFilters && initialFilters.length > 0 ? initialFilters : [];

  const filtered = useMemo(() => {
    if (active === "Tümü") return items;
    const hit = items.filter((p) => p.category === active);
    return hit.length > 0 ? hit : items;
  }, [active, items]);

  return (
    <section className="places animate-on-scroll" id="places">
      <div className="container">
        <SectionHead
          title="Sarıyer'de Nereye Gidilir?"
          subtitle="Lezzet durakları, manzaralı mekanlar ve daha fazlası..."
          linkLabel="Tüm Mekanlar"
          linkHref="#places"
        />
        {filters.length > 0 && (
          <div className="filters" role="tablist" aria-label="Mekan kategorileri">
            {filters.map((label, i) => (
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
        )}
        {/* Bootstrap grid: mobil 1, tablet 2, masaüstü 4 sütun — news-card ile aynı yapı */}
        <div className="place-grid row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 animate-stagger">
          {filtered.map((place) => (
            <div className="col" key={place.id}>
            <article className="news-card h-100">
              <Link href={place.href ?? "#places"} aria-label={place.name}>
                <div className="thumb" style={{ position: "relative" }}>
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    loading="lazy"
                  />
                  <span className={`tag ${place.tone || "blue"}`}>{place.category}</span>
                </div>
              </Link>
              <h3>
                <Link href={place.href ?? "#places"}>{place.name}</Link>
              </h3>
              {place.district && (
                <p style={{ fontSize: "13px", lineHeight: 1.55, color: "var(--muted)", margin: "0 0 12px", padding: "0 14px" }}>
                  {place.category} · {place.district}
                </p>
              )}
              <div className="meta">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <MapPin size={14} aria-hidden="true" style={{ color: "var(--primary)" }} /> {place.district || place.category}
                </span>
              </div>
            </article>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-muted">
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

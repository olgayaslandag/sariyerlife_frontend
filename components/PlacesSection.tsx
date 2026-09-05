"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBagShopping,
  faBorderAll,
  faImage,
  faLocationDot,
  faMartiniGlass,
  faMugHot,
  faMugSaucer,
  faUsers,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import SectionHead from "./SectionHead";
import BookmarkButton from "./BookmarkButton";
import { placeFilters, placeItems } from "@/data/content";

const filterIcons = [
  faBorderAll,
  faUtensils,
  faMugHot,
  faMugSaucer,
  faImage,
  faMartiniGlass,
  faUsers,
  faBagShopping,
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
    <section className="places" id="places">
      <div className="container">
        <SectionHead
          title="Sarıyer’de Nereye Gidilir?"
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
              <FontAwesomeIcon icon={filterIcons[i % filterIcons.length]} />
              &nbsp; {label}
            </button>
          ))}
        </div>
        {/* Bootstrap grid: mobil 1, tablet 2, masaüstü 4 sütun */}
        <div className="place-grid row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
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
                  <FontAwesomeIcon icon={faLocationDot} /> {place.district}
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
              Tümünü göster <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

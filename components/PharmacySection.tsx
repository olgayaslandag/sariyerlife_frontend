"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import SectionHead from "./SectionHead";
import { pharmacyItems } from "@/data/pharmacies";

export default function PharmacySection() {
  const [active, setActive] = useState<string>("Tümü");

  const districts = ["Tümü", ...Array.from(new Set(pharmacyItems.map((p) => p.dist)))];

  const filtered = active === "Tümü" ? pharmacyItems : pharmacyItems.filter((p) => p.dist === active);

  return (
    <section className="pharmacies animate-on-scroll" id="pharmacies">
      <div className="container">
        <SectionHead
          title="Nöbetçi Eczaneler"
          subtitle="Sarıyer ve çevresindeki nöbetçi eczaneler"
          linkLabel="Tüm Eczaneler"
          linkHref="#pharmacies"
        />
        <div className="filters" role="tablist" aria-label="İlçe filtresi">
          {districts.map((label) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={active === label}
              className={active === label ? "selected" : undefined}
              onClick={() => setActive(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="pharmacy-grid row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 animate-stagger">
          {filtered.map((pharmacy) => (
            <div className="col" key={pharmacy.name + pharmacy.address}>
              <article className="pharmacy-card h-100">
                <div className="pharmacy-body">
                  <h3>{pharmacy.name}</h3>
                  <div className="pharmacy-info">
                    <span>
                      <MapPin size={14} aria-hidden="true" /> {pharmacy.address}
                    </span>
                    <span>
                      <Phone size={14} aria-hidden="true" />{" "}
                      <a href={`tel:${pharmacy.phone.replace(/\s/g, "")}`}>{pharmacy.phone}</a>
                    </span>
                  </div>
                  {pharmacy.loc && (
                    <Link
                      className="pharmacy-map"
                      href={`https://www.google.com/maps?q=${pharmacy.loc}`}
                      target="_blank"
                      rel="noopener"
                    >
                      Haritada Göster
                    </Link>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

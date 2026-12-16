"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import SectionHead from "./SectionHead";
import { pharmacyItems as staticPharmacyItems, Pharmacy } from "@/data/pharmacies";

interface Props {
  initialItems?: Pharmacy[];
}

export default function PharmacySection({ initialItems }: Props = {}) {
  const items = initialItems && initialItems.length > 0 ? initialItems : staticPharmacyItems;
  const usingStatic = !initialItems || initialItems.length === 0;
  return (
    <section className="pharmacies animate-on-scroll" id="pharmacies">
      <div className="container">
        <SectionHead
          title="Nöbetçi Eczaneler"
          subtitle="Sarıyer ve çevresindeki nöbetçi eczaneler (bilgi amacıdır)"
          linkLabel="Tüm Eczaneler"
          linkHref={usingStatic ? "/news" : "#pharmacies"}
        />
        <div className="pharmacy-grid row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 animate-stagger">
          {items.map((pharmacy) => (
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
          {usingStatic && (
            <div className="col-12">
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", textAlign: "center", padding: "1rem" }}>
                Eczane bilgileri sadece bilgilendirme amacıyla sunulmaktadır. Gerçek ve güncel nöbetçi eczane bilgileri için ilgili resmi websiteye başvurulması önerilir.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

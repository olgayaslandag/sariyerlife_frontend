import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import SectionHead from "./SectionHead";
import type { EventItem } from "@/data/content";

interface Props {
  initialItems: EventItem[];
}

export default function EventsSection({ initialItems }: Props) {
  const items = initialItems;

  if (items.length === 0) return null;

  // Görseli olan ilk etkinlik sağdaki büyük kart olur; kalanlar soldaki liste.
  const featuredEvent = items.find((ev) => ev.image) ?? items[0];
  const listEvents = items.filter((ev) => ev !== featuredEvent);

  return (
    <section className="section events animate-on-scroll" id="events">
      <div className="container">
        <SectionHead
          title="Etkinlikler"
          subtitle="Sarıyer'de neler var?"
          linkLabel="Tüm Etkinlikler"
          linkHref="#events"
        />
        <div className="row g-4 align-items-start animate-pair">
          <div className="col-12 col-md-6 animate-slide-left">
            <div className="event-list animate-stagger">
              {listEvents.map((ev) => (
                <div className="event" key={ev.id}>
                  <time dateTime={ev.datetime}>
                    <b>{ev.day}</b>
                    <small>{ev.month}</small>
                  </time>
                  <div>
                    <span className={`event-type ${ev.toneClass}`}>{ev.type}</span>
                    <h3>
                      <Link href={ev.href ?? "#events"}>{ev.title}</Link>
                    </h3>
                    {ev.location ? (
                      <p>
                        <MapPin size={16} aria-hidden="true" /> {ev.location}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-md-6">
            <Link
              href={featuredEvent.href ?? "#events"}
              style={{ display: "block", position: "relative", borderRadius: "var(--radius-lg)", overflow: "hidden", minHeight: "320px", textDecoration: "none" }}
            >
              {featuredEvent.image ? (
                <Image
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              ) : null}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(transparent 25%, rgba(0,21,27,0.9))",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "1.5rem",
                }}
              >
                <span className="event-type" style={{ color: "var(--primary)" }}>{featuredEvent.type}</span>
                <h3 style={{ color: "#fff", fontSize: "1.25rem", fontWeight: 700, margin: "6px 0 4px", lineHeight: 1.25 }}>
                  {featuredEvent.title}
                </h3>
                {featuredEvent.location ? (
                  <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", margin: 0, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <MapPin size={14} aria-hidden="true" /> {featuredEvent.location}
                  </p>
                ) : null}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
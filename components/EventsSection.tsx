import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import SectionHead from "./SectionHead";
import { eventItems as staticEventItems, EventItem } from "@/data/content";

interface Props {
  initialItems?: EventItem[];
}

export default function EventsSection({ initialItems }: Props = {}) {
  const items = initialItems && initialItems.length > 0 ? initialItems : staticEventItems;
  return (
    <section className="section events animate-on-scroll" id="events">
      <div className="container">
        <SectionHead
          title="Etkinlikler"
          subtitle="Sarıyer'de neler var?"
          linkLabel="Tüm Etkinlikler"
          linkHref="#events"
        />
        {/* Bootstrap grid: liste (4) + öne çıkan (8) */}
        <div className="row g-4 align-items-start animate-pair">
          <div className="col-12 col-lg-4 animate-slide-left">
          <div className="event-list animate-stagger">
            {items.map((ev) => (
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
          <div className="col-12 col-lg-8 animate-slide-right">
          <div className="featured h-100">
            <span className="eyebrow light">ÖNE ÇIKAN ETKİNLİK</span>
            <h2>Boğaz'da Müzik Akşamı</h2>
            <p>Sarıyer'in eşsiz atmosferinde müzik dolu bir akşam sizleri bekliyor.</p>
            <Link className="btn btn-sm btn-primary" href="#events">
               Detaylar&nbsp; <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

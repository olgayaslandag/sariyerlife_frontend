import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import SectionHead from "./SectionHead";
import { eventItems } from "@/data/content";

export default function EventsSection() {
  return (
    <section className="section events" id="events">
      <div className="container">
        <SectionHead
          title="Etkinlikler"
          subtitle="Sarıyer’de neler var?"
          linkLabel="Tüm Etkinlikler"
          linkHref="#events"
        />
        {/* Bootstrap grid: liste (4) + öne çıkan (8) */}
        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-4">
          <div className="event-list">
            {eventItems.map((ev) => (
              <div className="event" key={ev.id}>
                <time dateTime={ev.datetime}>
                  <b>{ev.day}</b>
                  <small>{ev.month}</small>
                </time>
                <div>
                  <span className={`event-type ${ev.toneClass}`}>{ev.type}</span>
                  <h3>
                    <Link href="#events">{ev.title}</Link>
                  </h3>
                  <p>
                    <FontAwesomeIcon icon={faLocationDot} /> {ev.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
          </div>
          <div className="col-12 col-lg-8">
          <div className="featured h-100">
            <span className="eyebrow light">ÖNE ÇIKAN ETKİNLİK</span>
            <h2>Boğaz’da Müzik Akşamı</h2>
            <p>Sarıyer’in eşsiz atmosferinde müzik dolu bir akşam sizleri bekliyor.</p>
            <Link className="btn btn-sm btn-primary" href="#events">
              Detaylar&nbsp; <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

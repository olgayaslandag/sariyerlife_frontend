import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPlay } from "@fortawesome/free-solid-svg-icons";
import { videoItems } from "@/data/content";

export default function TvSection() {
  return (
    <section className="tv" id="tv">
      <div className="container tv-layout">
        <div className="tv-copy">
          <h2>Sarıyer Life TV</h2>
          <p>
            Sarıyer Life TV ile ilçenin en güzel yanlarını ekranlara taşıyoruz.
            Boğaz’ın eşsiz manzaraları, tarihi mahalleler, parklar ve doğal
            güzellikler…
          </p>
          <Link
            className="btn btn-sm btn-dark"
            href="https://www.youtube.com/channel/UC5zlecmAVu4JLfCtF0wre3Q/videos"
            target="_blank"
            rel="noopener"
          >
            Tüm Videolar&nbsp; <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        <div className="video-grid">
          {videoItems.map((video) => (
            <div
              className="video"
              key={video.id}
              style={{ position: "relative" }}
            >
              <Image
                src={video.thumb}
                alt={video.label}
                fill
                sizes="(max-width: 700px) 40vw, 200px"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
              <Link
                className="video-btn"
                href={video.href}
                target="_blank"
                rel="noopener"
                aria-label={video.label}
              >
                <FontAwesomeIcon icon={faPlay} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

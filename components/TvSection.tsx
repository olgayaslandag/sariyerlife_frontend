import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { videoItems as staticVideoItems, VideoItem } from "@/data/content";

interface Props {
  initialItems?: VideoItem[];
}

export default function TvSection({ initialItems }: Props = {}) {
  const items = initialItems && initialItems.length > 0 ? initialItems : staticVideoItems;
  return (
    <section className="tv animate-on-scroll" id="tv">
      {/* Bootstrap grid: metin (3) + videolar (9) */}
      <div className="container">
        <div className="row g-4 animate-pair">
        <div className="col-12 col-lg-3 animate-slide-left">
          <h2>Sarıyer Life TV</h2>
          <p>
            Sarıyer Life TV ile ilçenin en güzel yanlarını ekranlara taşıyoruz.
            Boğaz'ın eşsiz manzaraları, tarihi mahalleler, parklar ve doğal
            güzellikler…
          </p>
          <Link
            className="btn btn-sm btn-dark mt-3"
            href="https://www.youtube.com/channel/UC5zlecmAVu4JLfCtF0wre3Q/videos"
            target="_blank"
            rel="noopener"
          >
             Tüm Videolar&nbsp; <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="col-12 col-lg-9 animate-slide-right">
        <div className="row row-cols-2 row-cols-sm-3 row-cols-lg-6 g-2 animate-stagger">
          {items.map((video) => (
            <div className="col" key={video.id}>
            <div
              className="video"
              style={{ position: "relative" }}
            >
              <Image
                src={video.thumb || "/images/sariyer/panorama.jpg"}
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
                <span className="video-play-icon" aria-hidden="true">
                  <Play size={28} />
                </span>
              </Link>
            </div>
            </div>
          ))}
        </div>
        </div>
        </div>
      </div>
    </section>
  );
}

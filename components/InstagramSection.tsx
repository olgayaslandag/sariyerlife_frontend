import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Heart } from "lucide-react";
import { InstagramIcon } from "./BrandIcons";
import type { InstagramItem } from "@/data/content";

interface Props {
  initialItems: InstagramItem[];
}

export default function InstagramSection({ initialItems }: Props) {
  const items = initialItems;

  if (items.length === 0) return null;

  return (
    <section className="instagram animate-on-scroll" id="instagram">
      <div className="container">
        <div className="insta-heading animate-pair">
          <div className="insta-profile animate-slide-left">
             <span className="insta-avatar">
               <InstagramIcon size={22} />
             </span>
            <div>
              <span className="eyebrow">INSTAGRAM'DA BİZ</span>
              <h2>@sariyerlife_</h2>
              <p>Sarıyer'den hayatın içinden kareler</p>
            </div>
          </div>
          <Link
            className="insta-follow animate-slide-right"
            href="https://www.instagram.com/sariyerlife_/"
            target="_blank"
            rel="noopener"
          >
             Bizi Takip Edin <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {/* Instagram 8 sütun: Bootstrap row + tamamlayıcı .insta-8 (mobil 2 / tablet 4 / masaüstü 8) */}
        <div className="row g-2 insta-8 animate-stagger" aria-label="Sarıyer Life Instagram gönderileri">
          {items.map((item) => (
            <div key={item.id}>
            <Link
              className="ig"
              href="https://www.instagram.com/sariyerlife_/"
              target="_blank"
              rel="noopener"
              aria-label={item.label}
              style={{ position: "relative" }}
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 575px) 50vw, (max-width: 991px) 25vw, 12vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              )}
              <span className="ig-overlay">
                 <Heart size={14} aria-hidden="true" /> {item.caption}
               </span>
            </Link>
            </div>
          ))}
        </div>
        <div className="insta-bottom animate-fade">
          <span>
            <Camera size={16} aria-hidden="true" /> Yeni hikâyeler ve günlük keşifler
          </span>
        </div>
      </div>
    </section>
  );
}

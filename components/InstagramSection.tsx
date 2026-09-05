import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCamera } from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { instagramItems } from "@/data/content";

// Not: faHeart free-solid'te de var; brand import çakışmasın diye solid kullanıyoruz.
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";

export default function InstagramSection() {
  return (
    <section className="instagram" id="instagram">
      <div className="container">
        <div className="insta-heading">
          <div className="insta-profile">
            <span className="insta-avatar">
              <FontAwesomeIcon icon={faInstagram} />
            </span>
            <div>
              <span className="eyebrow">INSTAGRAM&apos;DA BİZ</span>
              <h2>@sariyerlife_</h2>
              <p>Sarıyer’den hayatın içinden kareler</p>
            </div>
          </div>
          <Link
            className="insta-follow"
            href="https://www.instagram.com/sariyerlife_/"
            target="_blank"
            rel="noopener"
          >
            Bizi Takip Edin <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        {/* Instagram 8 sütun: Bootstrap row + tamamlayıcı .insta-8 (mobil 2 / tablet 4 / masaüstü 8) */}
        <div className="row g-2 insta-8" aria-label="Sarıyer Life Instagram gönderileri">
          {instagramItems.map((item) => (
            <div key={item.id}>
            <Link
              className="ig"
              href="https://www.instagram.com/sariyerlife_/"
              target="_blank"
              rel="noopener"
              aria-label={item.label}
              style={{ position: "relative" }}
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="(max-width: 575px) 50vw, (max-width: 991px) 25vw, 12vw"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
              <span className="ig-overlay">
                <FontAwesomeIcon icon={faHeartSolid} /> {item.caption}
              </span>
            </Link>
            </div>
          ))}
        </div>
        <div className="insta-bottom">
          <span>
            <FontAwesomeIcon icon={faCamera} /> Yeni hikâyeler ve günlük keşifler
          </span>
        </div>
      </div>
    </section>
  );
}

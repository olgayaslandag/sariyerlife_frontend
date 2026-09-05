import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { exploreItems } from "@/data/content";

export default function DiscoverSection() {
  return (
    <section className="discover" id="discover">
      <div className="container discover-inner">
        <div className="discover-copy">
          <span className="eyebrow">
            KEŞFET <FontAwesomeIcon icon={faArrowRight} />
          </span>
          <h2>
            <Link href="#places">Sarıyer’i Keşfet</Link>
          </h2>
          <p>
            Boğaz’ın eşsiz manzaraları, tarihi dokusu, doğal güzellikleri ve
            benzersiz yaşam kültürüyle Sarıyer’i keşfedin.
          </p>
          <Link className="btn btn-sm btn-dark" href="#places">
            Tüm Rehberi Gör&nbsp; <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        <div className="explore-grid">
          {exploreItems.map((item, i) => (
            <Link
              key={item.id}
              href={item.href}
              className={`explore e${i + 1}`}
              style={{
                backgroundImage: `linear-gradient(transparent, #000b), url('${item.image}')`,
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { heroSlides } from "@/data/content";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  const go = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length),
    []
  );

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar">
      <div
        className="hero-bg"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(0,19,27,0.8), rgba(0,25,34,0.15)), url('${slide.image}')` }}
        role="img"
        aria-label={slide.title.join(" ")}
      />
      <div className="container hero-content" key={slide.id}>
        <span className="eyebrow light">{slide.eyebrow}</span>
        <h1>
          {slide.title.map((line, i) => (
            <span key={i}>
              {line}
              {i < slide.title.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p>{slide.description}</p>
        <Link className="btn btn-primary" href={slide.ctaHref}>
          {slide.ctaLabel}&nbsp; <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>
      <button
        className="slide-arrow btn left"
        type="button"
        aria-label="Önceki"
        onClick={() => go(-1)}
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <button
        className="slide-arrow btn right"
        type="button"
        aria-label="Sonraki"
        onClick={() => go(1)}
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
      <div className="slides" role="tablist" aria-label="Slayt seç">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slayt ${pad(s.id)}: ${s.title.join(" ")}`}
            title={s.title.join(" ")}
            className={i === index ? "slide-dot active" : "slide-dot"}
            onClick={() => setIndex(i)}
            onMouseEnter={() => setIndex(i)}
            onFocus={() => setIndex(i)}
          >
            {i === index ? <b>{pad(s.id)}</b> : <span>{pad(s.id)}</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

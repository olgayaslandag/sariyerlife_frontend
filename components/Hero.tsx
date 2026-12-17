"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HeroSlide } from "@/data/content";

interface Props {
  initialSlides: HeroSlide[];
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Hero({ initialSlides }: Props) {
  const slides = initialSlides;
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (isAnimating) return;
      const next = (displayedIndex + dir + slides.length) % slides.length;
      setIsAnimating(true);
      setDisplayedIndex(next);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    },
    [displayedIndex, isAnimating, slides.length]
  );

  const transitionTo = useCallback(
    (targetIndex: number) => {
      if (isAnimating || targetIndex === displayedIndex) return;
      setIsAnimating(true);
      setDisplayedIndex(targetIndex);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    },
    [displayedIndex, isAnimating]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const trackStyle = {
    transform: `translateX(-${displayedIndex * 100}%)`,
    transition: "transform 0.5s ease",
  };

  if (slides.length === 0) return null;

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar">
      <div className="hero-slides-track" style={trackStyle}>
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="hero-slide"
            style={{
              backgroundImage: slide.image
                ? `linear-gradient(180deg, rgba(0,19,27,0.25), rgba(0,25,34,0.75)), url('${slide.image}')`
                : "linear-gradient(180deg, rgba(0,19,27,0.25), rgba(0,25,34,0.75))",
            }}
          >
            <div className="hero-slide-content">
              <div className="container">
                <span className="hero-eyebrow light">{slide.eyebrow}</span>
                <h1>
                  {slide.title.map((line, lineIndex) => (
                    <span key={lineIndex}>
                      {line}
                      {lineIndex < slide.title.length - 1 && <br />}
                    </span>
                  ))}
                </h1>
                <p>{slide.description}</p>
                <Link className="btn btn-primary" href={slide.ctaHref}>
                  {slide.ctaLabel}&nbsp; <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slides" role="tablist" aria-label="Slayt seç">
        {slides.map((s, i) => {
          const isCurrent = i === displayedIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Slayt ${pad(i + 1)}: ${s.title.join(" ")}`}
              title={s.title.join(" ")}
              className={isCurrent ? "slide-dot active" : "slide-dot"}
              onClick={() => transitionTo(i)}
              onFocus={() => transitionTo(i)}
            >
              {isCurrent ? <b>{pad(i + 1)}</b> : <span>{pad(i + 1)}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

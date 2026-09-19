"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/content";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [contentVisible, setContentVisible] = useState(true);
  const [animatingIn, setAnimatingIn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const slide = heroSlides[displayIndex];

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 10);
    return () => clearTimeout(t);
  }, []);

  const transitionTo = useCallback(
    (next: number) => {
      if (next === displayIndex) return;
      setContentVisible(false);
      setAnimatingIn(false);

      timeoutRef.current = setTimeout(() => {
        setDisplayIndex(next);
        setIndex(next);
        setContentVisible(true);
        setAnimatingIn(true);
      }, 350);
    },
    [displayIndex]
  );

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = (displayIndex + dir + heroSlides.length) % heroSlides.length;
      transitionTo(next);
    },
    [displayIndex, transitionTo]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar">
      <div
        className="hero-bg"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,19,27,0.8), rgba(0,25,34,0.15)), url('${slide.image}')`,
        }}
      />

      <div
        className={`container hero-content ${mounted ? "hero-content-ready" : "hero-content-init"} ${contentVisible ? "hero-content-visible" : "hero-content-hidden"}`}
      >
        <span className={`hero-eyebrow ${animatingIn ? "hero-stagger" : ""}`}>{slide.eyebrow}</span>
        <h1 className={`${animatingIn ? "hero-stagger" : ""}`}>
          {slide.title.map((line, i) => (
            <span key={i}>
              {line}
              {i < slide.title.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className={`${animatingIn ? "hero-stagger" : ""}`}>{slide.description}</p>
        <Link className={`btn btn-primary ${animatingIn ? "hero-stagger" : ""}`} href={slide.ctaHref}>
           {slide.ctaLabel}&nbsp; <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

       <button className="slide-arrow btn left" type="button" aria-label="Önceki" onClick={() => go(-1)}>
         <ChevronLeft size={28} aria-hidden="true" />
       </button>
       <button className="slide-arrow btn right" type="button" aria-label="Sonraki" onClick={() => go(1)}>
         <ChevronRight size={28} aria-hidden="true" />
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
            onMouseEnter={() => transitionTo(i)}
            onFocus={() => transitionTo(i)}
          >
            {i === index ? <b>{pad(s.id)}</b> : <span>{pad(s.id)}</span>}
          </button>
        ))}
      </div>
    </section>
  );
}
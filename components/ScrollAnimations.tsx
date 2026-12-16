"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function ScrollAnimations() {
  const pathname = usePathname();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const revealedRef = useRef<Set<Element>>(new Set());

  const initAnimations = useCallback(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.querySelectorAll('.animate-on-scroll, .animate-stagger, .animate-pair, .animate-fade, .animate-scale, .animate-slide-left, .animate-slide-right, .animate-slide-up, .animate-slide-down').forEach(el => {
        el.classList.add('is-visible');
      });
      revealedRef.current = new Set();
      return;
    }

    document.querySelectorAll('.animate-on-scroll, .animate-stagger, .animate-pair, .animate-fade, .animate-scale, .animate-slide-left, .animate-slide-right, .animate-slide-up, .animate-slide-down').forEach(el => {
      el.classList.remove('is-visible');
    });
    revealedRef.current = new Set();

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -30px 0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealedRef.current.add(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    observerRef.current = observer;

    document.querySelectorAll('.animate-on-scroll, .animate-stagger, .animate-pair, .animate-fade, .animate-scale, .animate-slide-left, .animate-slide-right, .animate-slide-up, .animate-slide-down').forEach(el => {
      observer.observe(el);
    });

    // Fallback: reveal elements that enter viewport via wheel/scroll events
    function revealNearby() {
      document.querySelectorAll('.animate-on-scroll, .animate-stagger, .animate-pair, .animate-fade, .animate-scale, .animate-slide-left, .animate-slide-right, .animate-slide-up, .animate-slide-down').forEach(el => {
        if (revealedRef.current.has(el)) return;
        const rect = el.getBoundingClientRect();
        const isInViewport = rect.top >= 0 && rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.5;
        if (isInViewport) {
          el.classList.add('is-visible');
          revealedRef.current.add(el);
        }
      });
    }

    window.addEventListener('scroll', revealNearby, { passive: true });
    window.addEventListener('touchmove', revealNearby, { passive: true });

    return () => {
      window.removeEventListener('scroll', revealNearby);
      window.removeEventListener('touchmove', revealNearby);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      initAnimations();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [pathname, initAnimations]);

  return null;
}

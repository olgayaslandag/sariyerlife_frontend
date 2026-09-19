"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ChevronDown, Search } from "lucide-react";
import { navLinks } from "@/data/content";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  // ESC ile menüyü kapat — erişilebilirlik düzeltmesi
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <Link className="brand brand-logo" href="#top" aria-label="Sarıyer Life ana sayfa">
          <Image
            src="/images/logo-main.png"
            alt="Sarıyer Life - Hayatın İçinden Sarıyer"
            width={215}
            height={31}
            priority
          />
        </Link>
        <button
          className="menu-toggle btn p-0"
          type="button"
          aria-label="Menüyü aç"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
        <nav
          id="main-navigation"
          aria-label="Ana navigasyon"
          className={open ? "open" : undefined}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              className={link.active ? "active" : undefined}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
              {link.hasDropdown && (
                <ChevronDown size={14} aria-hidden="true" />
              )}
            </Link>
          ))}
        </nav>
        <Link className="nav-search" href="#search" aria-label="Arama">
          <Search size={20} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

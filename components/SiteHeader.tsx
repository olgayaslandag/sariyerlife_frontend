"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ChevronDown } from "lucide-react";
import { navLinks, type NavLink } from "@/data/content";
import SearchBox from "./SearchBox";

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <Link className="brand brand-logo" href="/" aria-label="Sarıyer Life ana sayfa">
          <Image
            src="/images/logo-main.png"
            alt="Sarıyer Life - Hayatın İçinden Sarıyer"
            width={215}
            height={31}
            style={{ width: "100%", height: "auto" }}
            priority
          />
        </Link>
        <button
          className="menu-toggle btn p-0"
          type="button"
          aria-label="Menüyü aç"
          aria-expanded={mobileOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
        <nav
          id="main-navigation"
          aria-label="Ana navigasyon"
          ref={navRef}
          className={mobileOpen ? "open" : undefined}
        >
          {navLinks.map((link) => (
            <div key={link.label} className="nav-item" onMouseLeave={() => setOpenDropdown(null)}>
              {link.hasDropdown ? (
                <button
                  type="button"
                  aria-expanded={openDropdown === link.label}
                  className="nav-dropdown-toggle"
                  onClick={() => setOpenDropdown((current) => (current === link.label ? null : link.label))}
                >
                  {link.label}
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
              ) : (
                <Link
                  href={link.href}
                  className={link.active ? "active" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )}
              {link.hasDropdown && link.dropdownItems && (
                <div className={`nav-dropdown ${openDropdown === link.label ? "is-open" : ""}`}>
                  {link.dropdownItems.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <SearchBox />
      </div>
    </header>
  );
}

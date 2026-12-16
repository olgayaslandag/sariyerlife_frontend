"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBox() {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const router = useRouter();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = term.trim();
    if (!q) {
      return;
    }
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setOpen(false);
    setTerm("");
  };

  return (
    <div className={`nav-search-wrap ${open ? "is-open" : ""}`}>
      {open ? (
        <form onSubmit={submit} className="nav-search-form" role="search">
          <input
            type="search"
            name="q"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Ara…"
            aria-label="Sitede ara"
            autoFocus
            onBlur={() => {
              if (!term.trim()) setOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
          />
          <button type="submit" aria-label="Ara">
            <Search size={18} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <button
          type="button"
          className="nav-search"
          aria-label="Arama"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Search size={20} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

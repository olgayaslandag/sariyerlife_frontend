"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClickPreloader() {
  const pathname = usePathname();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const link = target.closest("a");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      if (href.startsWith("http") || href.startsWith("//")) return;
      if (href.startsWith("#")) return;
      if (link.hasAttribute("download")) return;

      document.body.classList.add("is-navigating");
    };

    document.addEventListener("click", handleClick, { capture: true });

    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  useEffect(() => {
    document.body.classList.remove("is-navigating");
  }, [pathname]);

  return null;
}

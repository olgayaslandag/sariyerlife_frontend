"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";

export default function BookmarkButton({ label = "Yer imi" }: { label?: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      className={`bookmark${saved ? " saved" : ""}`}
      aria-label={label}
      aria-pressed={saved}
      onClick={() => setSaved((v) => !v)}
    >
      <Bookmark size={18} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}

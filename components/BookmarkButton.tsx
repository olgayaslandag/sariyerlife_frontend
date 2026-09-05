"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark as faBookmarkSolid } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as faBookmarkRegular } from "@fortawesome/free-regular-svg-icons";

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
      <FontAwesomeIcon icon={saved ? faBookmarkSolid : faBookmarkRegular} />
    </button>
  );
}

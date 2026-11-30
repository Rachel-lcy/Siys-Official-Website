"use client";

import { useState } from "react";

// Shows a review in full, or cut to a few lines with a "Read more" button when it is long.
export function ReviewText({ text, clamp = true, className = "" }) {
  const [open, setOpen] = useState(false);
  const isLong = clamp && text.length > 220;

  return (
    <div>
      <p className={`${className} ${isLong && !open ? "line-clamp-5" : ""}`}>&ldquo;{text}&rdquo;</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-2 text-sm font-bold text-purple-deep underline underline-offset-4 hover:text-ink"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

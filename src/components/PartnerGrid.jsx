"use client";

import { useState } from "react";

const PREVIEW = 18;

export function PartnerGrid({ items }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? items : items.slice(0, PREVIEW);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Funders and community partners</p>
          <h2 className="mt-3 text-4xl md:text-5xl">
            <span className="headline block">Organizations that</span>
            <span className="headline-italic block">stand behind our youth</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-ink-soft md:text-right">
          Corporate leaders, public institutions and foundations who fund, mentor and open doors for SIYS youth.
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {visible.map((p, i) => (
          <li
            key={p.slug}
            className={`${!showAll && i >= 8 ? "max-sm:hidden " : ""}group grid h-28 place-items-center rounded-[20px] border border-black/5 bg-paper p-3 transition-all duration-300 hover:-translate-y-1 hover:border-black/10 hover:bg-white hover:shadow-[0_16px_30px_-22px_rgba(35,18,18,0.5)]`}
          >
            {p.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.logo}
                alt={p.name}
                loading="lazy"
                className="max-h-14 w-auto max-w-[88%] object-contain opacity-70 grayscale transition duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
            ) : (
              <span className="text-center text-sm font-black uppercase leading-tight tracking-wide text-ink-soft transition-colors duration-300 group-hover:text-purple">
                {p.name}
              </span>
            )}
          </li>
        ))}
      </ul>

      {items.length > PREVIEW && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="rounded-full border border-ink px-6 py-3 text-sm font-bold hover:bg-ink hover:text-white"
          >
            {showAll ? "Show fewer partners" : `See all ${items.length} partners`}
          </button>
        </div>
      )}
    </div>
  );
}

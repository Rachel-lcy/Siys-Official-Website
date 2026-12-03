"use client";

// Building blocks shared by the dashboard list pages (Applications, Volunteers, and later Students and Events).

import { useEffect } from "react";

export const initials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export function Avatar({ name, tone = "bg-lilac text-purple-deep", size = "h-9 w-9 text-xs" }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-bold ${size} ${tone}`}>{initials(name)}</span>
  );
}

export function PageHeader({ title, meta, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm text-ink-soft">{meta}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      </div>
      {children}
    </header>
  );
}

// Pill tabs with a count after each label
export function StatusTabs({ options, value, onChange, count }) {
  return (
    <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 sm:w-fit">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`rounded-full px-4 py-2 text-sm capitalize ${value === o ? "bg-ink text-white" : "hover:bg-mist"}`}
        >
          {o} <span className="opacity-60">{count(o)}</span>
        </button>
      ))}
    </div>
  );
}

export const searchClass =
  "w-full rounded-full border border-black/10 bg-white px-4 py-2 text-sm outline-none focus:border-purple sm:w-72";
export const selectClass =
  "rounded-full border border-black/10 bg-white py-2 pl-4 pr-9 text-sm outline-none focus:border-purple";

// Slide-over panel. Closes on the × button, the dark backdrop or the Esc key.
export function Drawer({ open, onClose, label, header, footer, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/30 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`absolute inset-y-3 right-3 flex w-[calc(100%-1.5rem)] max-w-md flex-col rounded-[28px] bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-[110%]"
        }`}
      >
        {open && (
          <>
            <div className="flex items-start gap-4 border-b border-black/10 p-6">
              <div className="min-w-0 flex-1">{header}</div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full text-xl leading-none hover:bg-mist"
              >
                ×
              </button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto p-6">{children}</div>
            {footer && <div className="border-t border-black/10 p-6">{footer}</div>}
          </>
        )}
      </aside>
    </div>
  );
}

// Row of status buttons at the bottom of a drawer
export function StatusButtons({ options, current, onPick }) {
  return (
    <div className={`grid gap-2 ${options.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
      {options.map(({ s, label, on }) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          aria-pressed={current === s}
          className={`rounded-full border py-2.5 text-sm font-bold ${current === s ? on : "border-black/15 hover:border-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export const tone = {
  reviewing: "bg-lilac border-purple text-purple-deep",
  good: "bg-[#1f6b35] border-[#1f6b35] text-white",
  bad: "bg-[#8f2424] border-[#8f2424] text-white",
};

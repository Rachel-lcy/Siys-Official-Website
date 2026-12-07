"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Hamburger menu for phones and small tablets (hidden from the md breakpoint up).
export function MobileMenu({ links }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  // Close with Escape, and when tapping outside the menu
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onClick(e) {
      if (!panelRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-11 w-11 place-items-center rounded-full border border-ink bg-white"
      >
        <span className="relative block h-3.5 w-5" aria-hidden="true">
          <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="absolute inset-x-3 top-[4.75rem] z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[24px] bg-white p-3 shadow-[0_24px_50px_-20px_rgba(35,18,18,0.45)] ring-1 ring-black/5"
        >
          <nav aria-label="Mobile">
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} onClick={close} className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-bold hover:bg-paper">
                    {l.label}
                    <span aria-hidden="true" className="text-purple">→</span>
                  </Link>
                  {l.children && (
                    <ul className="mb-2 ml-4 border-l-2 border-lilac pl-3">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={close} className="block rounded-xl px-3 py-2 text-sm font-medium text-ink-soft hover:bg-paper hover:text-ink">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-2 grid gap-2 border-t border-black/10 pt-3">
            <Link href="/apply" onClick={close} className="rounded-full bg-purple py-3.5 text-center text-sm font-bold text-white">
              Apply free
            </Link>
            <Link href="/donate" onClick={close} className="rounded-full bg-[#fde7f0] py-3 text-center text-sm font-bold text-[#c2185b]">
              ♥ Donate
            </Link>
            <Link href="/login" onClick={close} className="rounded-full border border-ink py-3 text-center text-sm font-medium">
              Log in
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

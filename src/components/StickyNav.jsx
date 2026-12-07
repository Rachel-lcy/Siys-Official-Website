"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import icon from "@/assets/brand/siys-icon.png";
import { MobileMenu } from "./MobileMenu";

// A slim bar that slides in once the visitor scrolls past the hero,
// so "Apply now" is always one tap away and they always know where they are on the page.
export function StickyNav({ links }) {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the link for the section currently on screen
    const ids = links.map((l) => l.section ?? l.href.split("#")[1]).filter(Boolean);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [links]);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-3 top-3 z-50 transition-all duration-300 md:inset-x-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-white/85 py-2 pl-4 pr-2 shadow-[0_10px_30px_-12px_rgba(35,18,18,0.25)] backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2" tabIndex={show ? 0 : -1}>
          <Image src={icon} alt="" className="h-7 w-auto" />
          <span className="font-black tracking-tight">SIYS</span>
        </Link>
        <nav aria-label="Sections" className="hidden gap-1 text-sm md:flex">
          {links.map((l) => {
            const on = active && (l.section ?? l.href.split("#")[1]) === active;
            return (
              <Link
                key={l.label}
                href={l.href}
                tabIndex={show ? 0 : -1}
                aria-current={on ? "true" : undefined}
                className={`rounded-full px-4 py-2 ${on ? "bg-lilac font-medium text-purple-deep" : "hover:bg-mist"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <Link
            href="/login"
            tabIndex={show ? 0 : -1}
            className="hidden rounded-full px-4 py-2 text-sm font-medium hover:bg-mist sm:block"
          >
            Log in
          </Link>
          <Link
            href="/apply"
            tabIndex={show ? 0 : -1}
            className="whitespace-nowrap rounded-full bg-spark px-5 py-2.5 text-sm font-bold text-ink hover:bg-ink hover:text-white"
          >
            Apply free
          </Link>
          <div className="md:hidden">
            <MobileMenu links={links} />
          </div>
        </div>
      </div>
    </div>
  );
}

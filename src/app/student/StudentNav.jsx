"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Shared";

const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
const icons = {
  home: <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" />,
  units: (
    <>
      <path d="M4 5.5h6.5a2 2 0 0 1 2 2V19a1.5 1.5 0 0 0-1.5-1.5H4z" />
      <path d="M20 5.5h-6.5a2 2 0 0 0-2 2V19a1.5 1.5 0 0 1 1.5-1.5H20z" />
    </>
  ),
  community: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16.5" cy="10" r="2.5" />
      <path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M14 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 4 1.6 4.5 4" />
    </>
  ),
  journal: (
    <>
      <path d="M15.5 4.5 19.5 8.5 9 19H5v-4z" />
      <path d="M13 7l4 4" />
    </>
  ),
};

const items = [
  { href: "/student", label: "Home", icon: "home" },
  { href: "/student/units", label: "Units", icon: "units" },
  { href: "/student/community", label: "Community", icon: "community" },
  { href: "/student/journal", label: "Journal", icon: "journal" },
];

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...base}>
      {icons[name]}
    </svg>
  );
}

export function StudentNav() {
  const path = usePathname();
  const isActive = (href) => (href === "/student" ? path === "/student" : path.startsWith(href));

  return (
    <>
      <header className="flex items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-5">
        <Logo />
        {/* Desktop and tablet: pill tabs in the header */}
        <nav aria-label="Student" className="hidden gap-1 rounded-full bg-white p-1 md:flex">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={isActive(i.href) ? "page" : undefined}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm ${
                isActive(i.href) ? "bg-purple text-white" : "hover:bg-mist"
              }`}
            >
              {i.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium hover:border-ink">
          Log out
        </Link>
      </header>

      {/* Phones: tab bar at the bottom, within thumb reach */}
      <nav
        aria-label="Student"
        className="fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-[24px] bg-ink px-2 py-2 text-white shadow-xl md:hidden"
      >
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            aria-current={isActive(i.href) ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-medium ${
              isActive(i.href) ? "bg-white/15 text-spark" : "text-white/70"
            }`}
          >
            <Icon name={i.icon} />
            {i.label}
          </Link>
        ))}
      </nav>
    </>
  );
}

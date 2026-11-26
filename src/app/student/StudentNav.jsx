"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Shared";

const items = [
  { href: "/student", label: "Home" },
  { href: "/student/units", label: "Units" },
  { href: "/student/journal", label: "Journal" },
];

export function StudentNav() {
  const path = usePathname();
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
      <Logo />
      <nav aria-label="Student" className="order-3 flex w-full gap-1 rounded-full bg-white p-1 sm:order-none sm:w-auto">
        {items.map((i) => {
          const active = i.href === "/student" ? path === "/student" : path.startsWith(i.href);
          return (
            <Link
              key={i.href}
              href={i.href}
              aria-current={active ? "page" : undefined}
              className={`flex-1 rounded-full px-5 py-2 text-center text-sm sm:flex-none ${active ? "bg-ink text-white" : "hover:bg-mist"}`}
            >
              {i.label}
            </Link>
          );
        })}
      </nav>
      <Link href="/" className="rounded-full border border-ink px-5 py-2 text-sm font-medium hover:bg-ink hover:text-white">
        Log out
      </Link>
    </header>
  );
}

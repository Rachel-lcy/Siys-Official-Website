"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Shared";
import { resetStore } from "@/lib/store";

const items = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/applications", label: "Applications" },
  { href: "/dashboard/volunteers", label: "Volunteers" },
  { href: "/dashboard/students", label: "Students" },
  { href: "/dashboard/events", label: "Events" },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="flex flex-col gap-6 rounded-[28px] bg-ink p-5 text-white lg:min-h-[calc(100vh-3rem)] lg:w-60 lg:p-6">
      <div className="flex items-center justify-between lg:block">
        <div className="rounded-full bg-white px-4 py-2 text-ink lg:inline-block">
          <Logo />
        </div>
        <p className="text-xs text-white/60 lg:mt-3">Staff dashboard</p>
      </div>
      <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:flex-col">
        {items.map((i) => {
          const active = path === i.href;
          return (
            <Link
              key={i.href}
              href={i.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm ${active ? "bg-lilac text-ink" : "text-white/80 hover:bg-white/10"}`}
            >
              {i.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/60 lg:block lg:space-y-2">
        <p className="hidden lg:block">Signed in as staff@siys.ca (demo)</p>
        <button type="button" onClick={resetStore} className="underline underline-offset-4 hover:text-white">
          Reset demo data
        </button>
        <Link href="/" className="block underline underline-offset-4 hover:text-white">
          Log out
        </Link>
      </div>
    </aside>
  );
}

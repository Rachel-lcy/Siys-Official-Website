"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resetStore, updateStore, useStore } from "@/lib/store";
import { sessionOf, sharedJournalsOf, studentsOf } from "./people";
import iconLight from "@/assets/brand/siys-icon-light.png";
import {
  IconCalendar,
  IconCap,
  IconChat,
  IconGrid,
  IconHeart,
  IconInbox,
  IconPen,
} from "./icons";

export function Sidebar() {
  const path = usePathname();
  const data = useStore();
  const { role, mentor } = sessionOf(data);
  const myStudents = mentor
    ? studentsOf(data).filter((s) => s.mentor === mentor.name)
    : [];
  const staffItems = [
    { href: "/dashboard", label: "Overview", Icon: IconGrid },
    {
      href: "/dashboard/applications",
      label: "Applications",
      Icon: IconInbox,
      badge: data.applications.filter((a) => a.status === "new").length,
    },
    {
      href: "/dashboard/volunteers",
      label: "Volunteers",
      Icon: IconHeart,
      badge: data.volunteers.filter((v) => v.status === "new").length,
    },
    { href: "/dashboard/students", label: "Students", Icon: IconCap },
    { href: "/dashboard/events", label: "Events", Icon: IconCalendar },
    {
      href: "/dashboard/community",
      label: "Community",
      Icon: IconChat,
      badge: (data.posts || []).filter(
        (p) =>
          (p.reports > 0 && !p.reviewed) ||
          (p.replies || []).some((r) => r.reports > 0 && !r.reviewed),
      ).length,
    },
  ];
  // Mentors only get the pages about their own students
  const mentorItems = [
    { href: "/dashboard", label: "Overview", Icon: IconGrid },
    {
      href: "/dashboard/my-students",
      label: "My students",
      Icon: IconCap,
    },
    {
      href: "/dashboard/journals",
      label: "Shared journals",
      Icon: IconPen,
      badge: myStudents
        .flatMap((s) => sharedJournalsOf(data, s.id))
        .filter((j) => !(j.comments || []).length).length,
    },
    { href: "/dashboard/community", label: "Community", Icon: IconChat },
  ];
  const items = role === "mentor" ? mentorItems : staffItems;

  return (
    <aside className="flex flex-col gap-6 rounded-[28px] bg-ink p-5 text-white lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-60 lg:p-6">
      <Link href="/dashboard" className="flex items-center gap-3">
        <Image src={iconLight} alt="" className="h-9 w-auto" />
        <span>
          <span className="block font-black leading-none tracking-tight">
            SIYS
          </span>
          <span className="mt-1 block text-xs text-white/60">
            {role === "mentor" ? "Mentor space" : "Staff dashboard"}
          </span>
        </span>
      </Link>

      <nav
        aria-label="Dashboard"
        className="flex gap-1 overflow-x-auto lg:flex-col"
      >
        {items.map(({ href, label, Icon, badge }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-lilac font-medium text-ink"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="shrink-0" />
              <span className="flex-1">{label}</span>
              {badge > 0 && (
                <span
                  className={`grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-bold ${
                    active ? "bg-purple text-white" : "bg-spark text-ink"
                  }`}
                  aria-label={`${badge} new`}
                >
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-white/10 text-xs text-white/60 lg:block lg:space-y-3 lg:border-t lg:pt-5">
        <div className="hidden items-center gap-3 lg:flex">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-purple text-xs font-bold text-white">
            {role === "mentor" ? mentor?.name?.[0] : "S"}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-white">
              {role === "mentor" ? mentor?.name : "SIYS staff"}
            </span>
            <span className="block truncate">
              {role === "mentor" ? "Mentor" : "staff@siys.ca (demo)"}
            </span>
          </span>
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={resetStore}
            className="underline underline-offset-4 hover:text-white"
          >
            Reset demo data
          </button>
          <Link
            href={role === "mentor" ? "/login/mentor" : "/login/staff"}
            onClick={() =>
              updateStore((d) => {
                d.session = { role: "staff" };
              })
            }
            className="underline underline-offset-4 hover:text-white"
          >
            Log out
          </Link>
        </div>
      </div>
    </aside>
  );
}

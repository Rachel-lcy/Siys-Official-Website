"use client";

import Link from "next/link";
import { DemoNote, StatusPill } from "@/components/ui";
import { formatDate, useStore, useToday } from "@/lib/store";

export function Overview() {
  const data = useStore();
  const now = useToday();
  const upcoming = data.events.filter((e) => e.date >= now).sort((a, b) => a.date.localeCompare(b.date));
  const activeStudents = data.students.filter((s) => s.unitsDone < 5).length;

  const kpis = [
    { label: "New applications", value: data.applications.filter((a) => a.status === "new").length, href: "/dashboard/applications", tone: "bg-[#d7f4fd]" },
    { label: "Active students", value: activeStudents, href: "/dashboard/students", tone: "bg-white" },
    { label: "Volunteers", value: data.volunteers.length, href: "/dashboard/volunteers", tone: "bg-lilac" },
    { label: "Upcoming events", value: upcoming.length, href: "/dashboard/events", tone: "bg-white" },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm text-ink-soft">Welcome back</p>
        <h1 className="mt-1 text-4xl md:text-5xl">
          <span className="headline">Overview</span>
        </h1>
      </header>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className={`rounded-[24px] p-5 hover:-translate-y-0.5 transition-transform ${k.tone}`}>
            <p className="text-sm text-ink-soft">{k.label}</p>
            <p className="mt-6 text-5xl font-bold tracking-tight">{k.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.5fr_1fr]">
        <section className="rounded-[24px] bg-white p-5 md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Latest applications</h2>
            <Link href="/dashboard/applications" className="text-sm underline underline-offset-4">View all</Link>
          </div>
          <ul className="mt-4 divide-y divide-black/10">
            {data.applications.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{a.name}</p>
                  <p className="truncate text-xs text-ink-soft">{a.program} · {formatDate(a.submitted)}</p>
                </div>
                <StatusPill status={a.status} />
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[24px] bg-white p-5 md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Coming up</h2>
            <Link href="/dashboard/events" className="text-sm underline underline-offset-4">Manage</Link>
          </div>
          <ul className="mt-4 space-y-3">
            {upcoming.slice(0, 4).map((e) => (
              <li key={e.id} className="flex items-center gap-3 text-sm">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lilac text-center text-[11px] font-bold leading-tight">
                  {formatDate(e.date).split(",")[0]}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">{e.title}</p>
                  <p className="truncate text-xs text-ink-soft">{e.time} · {e.location}</p>
                </div>
              </li>
            ))}
            {!upcoming.length && <li className="text-sm text-ink-soft">No upcoming events. Add one on the Events page.</li>}
          </ul>
        </section>
      </div>

      <DemoNote>
        Demo mode: this dashboard uses sample data saved in your browser. Applications you submit on the website show up
        here. Once Supabase is connected, staff will see real submissions from every device.
      </DemoNote>
    </div>
  );
}

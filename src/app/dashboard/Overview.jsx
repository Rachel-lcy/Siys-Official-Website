"use client";

import Link from "next/link";
import { DemoNote, StatusPill } from "@/components/ui";
import { formatDate, useStore, useToday } from "@/lib/store";
import { MentorOverview } from "./MentorOverview";
import { sessionOf } from "./people";
import { IconArrow, IconCalendar, IconCap, IconChat, IconCheck, IconClock, IconHeart, IconInbox, IconPlus } from "./icons";

// Whole days from one ISO date to another
function daysBetween(from, to) {
  return Math.round((new Date(`${to}T12:00:00`) - new Date(`${from}T12:00:00`)) / 86400000);
}

const shortProgram = (p = "") => (p.startsWith("5-Day") ? "5-Day" : "5-Week");

const stages = [
  { key: "new", label: "New", color: "bg-purple" },
  { key: "reviewing", label: "Reviewing", color: "bg-lilac-deep" },
  { key: "accepted", label: "Accepted", color: "bg-[#4ade80]" },
  { key: "declined", label: "Declined", color: "bg-black/15" },
];

function Card({ title, action, href, children, className = "" }) {
  return (
    <section className={`rounded-[24px] bg-white p-5 md:p-6 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{title}</h2>
        {action && (
          <Link href={href} className="text-sm text-ink-soft underline underline-offset-4 hover:text-ink">
            {action}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function Overview() {
  const data = useStore();
  const now = useToday();
  if (sessionOf(data).role === "mentor") return <MentorOverview />;

  const newApps = data.applications.filter((a) => a.status === "new");
  const newVols = data.volunteers.filter((v) => v.status === "new");
  const activeStudents = data.students.filter((s) => s.unitsDone < 5);
  const quiet = now ? activeStudents.filter((s) => daysBetween(s.lastActive, now) >= 7) : [];
  const upcoming = data.events.filter((e) => e.date >= now).sort((a, b) => a.date.localeCompare(b.date));
  const nextEvent = now ? upcoming[0] : null;
  const daysToNext = nextEvent ? daysBetween(now, nextEvent.date) : null;

  const reported = (data.posts || []).filter((p) => (p.reports > 0 && !p.reviewed) || (p.replies || []).some((r) => r.reports > 0 && !r.reviewed));

  // What staff should deal with first
  const todo = [
    reported.length > 0 && {
      href: "/dashboard/community",
      Icon: IconChat,
      text: `${reported.length} reported post${reported.length > 1 ? "s" : ""} to review`,
    },
    newApps.length > 0 && {
      href: "/dashboard/applications",
      Icon: IconInbox,
      text: `${newApps.length} new application${newApps.length > 1 ? "s" : ""} to review`,
    },
    newVols.length > 0 && {
      href: "/dashboard/volunteers",
      Icon: IconHeart,
      text: `${newVols.length} new volunteer${newVols.length > 1 ? "s" : ""} to approve`,
    },
    quiet.length > 0 && {
      href: "/dashboard/students",
      Icon: IconClock,
      text: `${quiet.length} student${quiet.length > 1 ? "s" : ""} inactive for 7+ days`,
    },
    nextEvent &&
      daysToNext <= 14 && {
        href: "/dashboard/events",
        Icon: IconCalendar,
        text: `${nextEvent.title} ${daysToNext === 0 ? "today" : daysToNext === 1 ? "tomorrow" : `in ${daysToNext} days`}`,
      },
  ].filter(Boolean);

  const kpis = [
    { label: "New applications", value: newApps.length, sub: `${data.applications.length} total`, href: "/dashboard/applications", Icon: IconInbox, hot: newApps.length > 0 },
    { label: "New volunteers", value: newVols.length, sub: `${data.volunteers.length} total`, href: "/dashboard/volunteers", Icon: IconHeart },
    { label: "Active students", value: activeStudents.length, sub: "In current cohorts", href: "/dashboard/students", Icon: IconCap },
    {
      label: "Upcoming events",
      value: upcoming.length,
      sub: nextEvent ? `Next: ${formatDate(nextEvent.date).split(",")[0]}` : "Nothing scheduled",
      href: "/dashboard/events",
      Icon: IconCalendar,
    },
  ];

  const total = data.applications.length || 1;
  const dateLabel = now
    ? new Date(`${now}T12:00:00`).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" })
    : "";

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-ink-soft">{dateLabel || " "}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">Welcome back 👋</h1>
        </div>
        <Link
          href="/dashboard/events?new=1"
          className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-deep"
        >
          <IconPlus width="18" height="18" /> Add event
        </Link>
      </header>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map(({ label, value, sub, href, Icon, hot }) => (
          <Link
            key={label}
            href={href}
            className={`group rounded-[24px] p-5 transition-transform hover:-translate-y-0.5 ${hot ? "bg-purple text-white" : "bg-white"}`}
          >
            <div className="flex items-center justify-between">
              <p className={`text-sm ${hot ? "text-white/80" : "text-ink-soft"}`}>{label}</p>
              <span className={`grid h-9 w-9 place-items-center rounded-full ${hot ? "bg-white/15" : "bg-lilac text-purple-deep"}`}>
                <Icon />
              </span>
            </div>
            <p className="mt-4 text-5xl font-bold tracking-tight">{value}</p>
            <p className={`mt-1 text-xs ${hot ? "text-white/70" : "text-ink-soft"}`}>{sub}</p>
          </Link>
        ))}
      </div>

      {/* Needs attention + pipeline */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1fr_1.4fr]">
        <Card title="Needs your attention">
          {todo.length ? (
            <ul className="mt-4 space-y-2">
              {todo.map(({ href, Icon, text }) => (
                <li key={text}>
                  <Link href={href} className="group flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-sm hover:bg-lilac">
                    <Icon className="shrink-0 text-purple-deep" />
                    <span className="flex-1 font-medium">{text}</span>
                    <IconArrow width="18" height="18" className="text-ink-soft transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 flex items-center gap-2 rounded-2xl bg-mist px-4 py-3 text-sm">
              <IconCheck className="text-[#1f6b35]" /> All caught up. Nice work.
            </p>
          )}
        </Card>

        <Card title="Application pipeline" action="View all" href="/dashboard/applications">
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-mist" aria-hidden="true">
            {stages.map((s) => {
              const n = data.applications.filter((a) => a.status === s.key).length;
              return n ? <div key={s.key} className={s.color} style={{ width: `${(n / total) * 100}%` }} /> : null;
            })}
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stages.map((s) => (
              <div key={s.key} className="rounded-2xl bg-mist px-4 py-3">
                <dt className="flex items-center gap-2 text-xs text-ink-soft">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
                  {s.label}
                </dt>
                <dd className="mt-1 text-2xl font-bold">{data.applications.filter((a) => a.status === s.key).length}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>

      {/* Latest applications + volunteers and events */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Latest applications" action="View all" href="/dashboard/applications">
          <ul className="mt-3 divide-y divide-black/10">
            {data.applications.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3 text-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lilac text-xs font-bold text-purple-deep">
                  {a.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{a.name}</p>
                  <p className="truncate text-xs text-ink-soft">
                    {a.age} · {a.city} · {formatDate(a.submitted)}
                  </p>
                </div>
                <span className="hidden rounded-full border border-black/10 px-2.5 py-1 text-xs sm:inline-block">
                  {shortProgram(a.program)}
                </span>
                <StatusPill status={a.status} />
              </li>
            ))}
          </ul>
        </Card>

        <div className="grid min-w-0 grid-cols-1 gap-3">
          <Card title="New volunteers" action="Manage" href="/dashboard/volunteers">
            <ul className="mt-3 space-y-3">
              {data.volunteers.slice(0, 3).map((v) => (
                <li key={v.id} className="flex items-center gap-3 text-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fde7f1] text-xs font-bold text-[#a3195b]">
                    {v.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{v.name}</p>
                    <p className="truncate text-xs text-ink-soft">
                      {v.role} · {v.expertise}
                    </p>
                  </div>
                  <StatusPill status={v.status} />
                </li>
              ))}
              {!data.volunteers.length && <li className="text-sm text-ink-soft">No volunteers yet.</li>}
            </ul>
          </Card>

          <Card title="Coming up" action="Manage" href="/dashboard/events">
            <ul className="mt-3 space-y-3">
              {upcoming.slice(0, 3).map((e) => {
                const [mon, day] = formatDate(e.date).split(",")[0].split(" ");
                return (
                  <li key={e.id} className="flex items-center gap-3 text-sm">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lilac text-center leading-none">
                      <span>
                        <span className="block text-[10px] font-bold uppercase text-purple-deep">{mon}</span>
                        <span className="block text-base font-bold">{day}</span>
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{e.title}</p>
                      <p className="truncate text-xs text-ink-soft">
                        {e.time} · {e.location}
                      </p>
                    </div>
                  </li>
                );
              })}
              {!upcoming.length && <li className="text-sm text-ink-soft">No upcoming events. Add one on the Events page.</li>}
            </ul>
          </Card>
        </div>
      </div>

      {/* Demo hint shows only while developing (npm run dev), never on the live site */}
      {process.env.NODE_ENV === "development" && (
        <DemoNote>
          Demo mode: this dashboard uses sample data saved in your browser. Applications you submit on the website show up
          here. Once Supabase is connected, staff will see real submissions from every device.
        </DemoNote>
      )}
    </div>
  );
}

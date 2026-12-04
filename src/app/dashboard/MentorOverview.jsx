"use client";

import Link from "next/link";
import { formatDate, useStore, useToday } from "@/lib/store";
import { CHECKIN } from "@/app/student/progress";
import { Avatar } from "./parts";
import { IconArrow, IconCheck, IconClock, IconPen } from "./icons";
import { TOTAL_UNITS, daysSince, sessionOf, sharedJournalsOf, stageOf, studentsOf } from "./people";

// What a mentor sees first: who needs them this week
export function MentorOverview() {
  const data = useStore();
  const now = useToday();
  const { mentor } = sessionOf(data);
  const mine = studentsOf(data).filter((s) => s.mentor === mentor?.name);
  const current = mine.filter((s) => stageOf(s, now) !== "graduated");
  const quiet = current.filter((s) => stageOf(s, now) === "at risk");
  const journals = mine.flatMap((s) => sharedJournalsOf(data, s.id).map((j) => ({ ...j, student: s })));
  const unanswered = journals.filter((j) => !(j.comments || []).length);
  const first = mentor?.name.split(" ")[0] || "there";

  const todo = [
    ...quiet.map((s) => ({
      href: "/dashboard/my-students",
      Icon: IconClock,
      text: `Check in with ${s.name.split(" ")[0]}: no activity for ${daysSince(s.lastActive, now)} days`,
    })),
    unanswered.length > 0 && {
      href: "/dashboard/journals",
      Icon: IconPen,
      text: `${unanswered.length} shared journal ${unanswered.length > 1 ? "entries" : "entry"} waiting for a note`,
    },
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-ink-soft">Weekly check-ins: {CHECKIN.label} {CHECKIN.time}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">Hi {first} 👋</h1>
      </header>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
        {[
          { label: "My students", value: current.length, sub: `${mine.length - current.length} graduated`, href: "/dashboard/my-students" },
          { label: "Need a check-in", value: quiet.length, sub: "No activity for 7+ days", href: "/dashboard/my-students", hot: quiet.length > 0 },
          { label: "Shared journals", value: unanswered.length, sub: `${journals.length} shared with you`, href: "/dashboard/journals" },
        ].map((k) => (
          <Link key={k.label} href={k.href} className={`rounded-[24px] p-5 ${k.hot ? "bg-purple text-white" : "bg-white"}`}>
            <p className={`text-sm ${k.hot ? "text-white/80" : "text-ink-soft"}`}>{k.label}</p>
            <p className="mt-4 text-5xl font-bold tracking-tight">{k.value}</p>
            <p className={`mt-1 text-xs ${k.hot ? "text-white/70" : "text-ink-soft"}`}>{k.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        <section className="rounded-[24px] bg-white p-5 md:p-6">
          <h2 className="text-lg font-bold">This week</h2>
          {todo.length ? (
            <ul className="mt-4 space-y-2">
              {todo.map(({ href, Icon, text }) => (
                <li key={text}>
                  <Link href={href} className="group flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-sm hover:bg-lilac">
                    <Icon className="shrink-0 text-purple-deep" />
                    <span className="flex-1 font-medium">{text}</span>
                    <IconArrow width="18" height="18" className="text-ink-soft" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 flex items-center gap-2 rounded-2xl bg-mist px-4 py-3 text-sm">
              <IconCheck className="text-[#1f6b35]" /> Everyone is on track. Nice work.
            </p>
          )}
        </section>

        <section className="rounded-[24px] bg-white p-5 md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">My students</h2>
            <Link href="/dashboard/my-students" className="text-sm text-ink-soft underline underline-offset-4">
              View all
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-black/10">
            {current.map((s) => (
              <li key={s.id} className="flex items-center gap-3 py-3 text-sm">
                <Avatar name={s.name} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{s.name}</p>
                  <p className="text-xs text-ink-soft">
                    {s.unitsDone} of {TOTAL_UNITS} units · last active {formatDate(s.lastActive)}
                  </p>
                </div>
                <div className="flex w-24 gap-0.5" aria-hidden="true">
                  {Array.from({ length: TOTAL_UNITS }, (_, i) => (
                    <span key={i} className={`h-1.5 flex-1 rounded-full ${i < s.unitsDone ? "bg-purple" : "bg-mist"}`} />
                  ))}
                </div>
              </li>
            ))}
            {!current.length && <li className="py-3 text-sm text-ink-soft">No students matched with you yet.</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}

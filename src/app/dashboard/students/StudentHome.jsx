"use client";

import Link from "next/link";
import { ProgressBar, DemoNote } from "@/components/ui";
import { Squiggle } from "@/components/Shared";
import { audienceOf, formatDate, useStore, useToday } from "@/lib/store";
import { units } from "@/lib/units";

export function StudentHome() {
  const data = useStore();
  const now = useToday();
  const me = data.students.find((s) => s.id === data.me.studentId);
  const firstName = me ? me.name.split(" ")[0] : "there";
  const done = units.filter((u) => data.me.progress[u.id]?.done).length;
  const current = units.find((u) => !data.me.progress[u.id]?.done);
  const answered = current ? Object.values(data.me.progress[current.id]?.answers || {}).filter((a) => a.trim()).length : 0;
  const events = data.events.filter((e) => e.date >= now && audienceOf(e) !== "volunteers").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[28px] bg-lilac p-7 md:p-10">
        <Squiggle className="pointer-events-none absolute inset-x-0 -bottom-4 h-40 w-full text-lilac-deep" />
        <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h1 className="text-5xl md:text-7xl">
            <span className="headline block">Hi {firstName},</span>
            <span className="headline-italic block">keep building</span>
          </h1>
          <div className="space-y-2 rounded-[24px] bg-white p-5">
            <p className="text-sm text-ink-soft">{me?.cohort} cohort</p>
            <p className="text-3xl font-bold">{done} of 5 units</p>
            <ProgressBar value={(done / 5) * 100} />
            <p className="text-xs text-ink-soft">{done === 5 ? "You've finished the program. Congratulations!" : `${5 - done} units to graduation`}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        {current ? (
          <Link href={`/student/units/${current.id}`} className="group flex flex-col justify-between gap-8 rounded-[24px] bg-white p-6 md:p-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-ink-soft">
              <span>This week · Week {current.week}</span>
              <span>{current.stage}</span>
            </div>
            <div className="space-y-3">
              <h2 className="text-4xl">
                <span className="headline">{current.title}</span>
              </h2>
              <p className="text-ink-soft">{current.summary}</p>
              <p className="text-sm">{answered} of {current.questions.length} worksheet questions answered</p>
            </div>
            <span className="self-start rounded-full bg-ink px-6 py-3 text-sm font-medium text-white group-hover:bg-black">
              Continue unit
            </span>
          </Link>
        ) : (
          <div className="rounded-[24px] bg-white p-8">
            <h2 className="text-3xl font-bold">All units complete</h2>
            <p className="mt-2 text-ink-soft">Get ready for your graduation showcase.</p>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center gap-4 rounded-[24px] bg-white p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cyan text-sm font-bold">
              {me?.mentor.split(" ").map((p) => p[0]).join("")}
            </span>
            <div>
              <p className="text-xs text-ink-soft">Your mentor</p>
              <p className="font-bold">{me?.mentor}</p>
              <p className="text-sm text-ink-soft">Weekly check-in, Thursdays 6:00 pm</p>
            </div>
          </div>
          <div className="rounded-[24px] bg-white p-5">
            <p className="font-bold">Coming up</p>
            <ul className="mt-3 space-y-3">
              {events.map((e) => (
                <li key={e.id} className="text-sm">
                  <p className="font-medium">{e.title}</p>
                  <p className="text-xs text-ink-soft">{formatDate(e.date)} · {e.time} · {e.location}</p>
                  {e.description && <p className="mt-1 text-xs leading-relaxed">{e.description}</p>}
                  {e.link && (
                    <a
                      href={e.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-xs font-bold text-purple-deep underline underline-offset-4"
                    >
                      Join or RSVP →
                    </a>
                  )}
                </li>
              ))}
              {!events.length && <li className="text-sm text-ink-soft">Nothing scheduled yet.</li>}
            </ul>
          </div>
          <Link href="/student/journal" className="block rounded-[24px] bg-[#d7f4fd] p-5">
            <p className="font-bold">Journal</p>
            <p className="text-sm text-ink-soft">{data.me.journal.length} {data.me.journal.length === 1 ? "entry" : "entries"} · Write about your week</p>
          </Link>
        </div>
      </div>

      <DemoNote>Demo mode: you are signed in as a sample student. Your answers are saved in this browser.</DemoNote>
    </div>
  );
}

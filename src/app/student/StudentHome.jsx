"use client";

import Link from "next/link";
import { DemoNote } from "@/components/ui";
import { formatDate, updateStore, useStore, useToday } from "@/lib/store";
import { units } from "@/lib/units";
import { CHECKIN, studentState } from "./progress";

const initials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

function Check({ done }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${
        done ? "border-purple bg-purple text-white" : "border-black/20 bg-white"
      }`}
    >
      {done ? "✓" : ""}
    </span>
  );
}

export function StudentHome() {
  const data = useStore();
  const now = useToday();
  const st = studentState(data, now);
  const firstName = st.me ? st.me.name.split(" ")[0] : "there";
  const tasksDone = st.tasks.filter((t) => t.done).length;
  const hasMentor = st.me?.mentor && st.me.mentor !== "Not assigned";

  function toggleCheckin() {
    updateStore((d) => {
      d.me.checkins ||= {};
      d.me.checkins[st.current.id] = !d.me.checkins[st.current.id];
    });
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Greeting + progress, kept short so this week's tasks show on the first screen of a phone */}
      <section className="grid gap-4 rounded-[28px] bg-lilac p-5 md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div>
          <p className="text-sm text-ink-soft">{st.me?.cohort} cohort</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-5xl">
            Hi {firstName}, <span className="headline-italic font-normal">keep building</span>
          </h1>
        </div>
        <div className="flex items-center gap-4 rounded-[22px] bg-white p-4 md:min-w-80">
          <div className="flex-1">
            <p className="text-sm font-bold">
              {st.doneCount} of {units.length} units
            </p>
            <div className="mt-2 flex gap-1" aria-hidden="true">
              {units.map((u, i) => (
                <span key={u.id} className={`h-2 flex-1 rounded-full ${i < st.doneCount ? "bg-purple" : "bg-mist"}`} />
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-soft">
              {st.doneCount === units.length ? "Program complete. Congratulations!" : `${units.length - st.doneCount} units to graduation`}
            </p>
          </div>
          {st.daysToPitch !== null && (
            <div className="rounded-2xl bg-spark px-3 py-2 text-center leading-none">
              <p className="text-2xl font-black">{st.daysToPitch}</p>
              <p className="mt-1 text-[10px] font-bold uppercase">days to pitch day</p>
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* This week */}
        {st.current ? (
          <section className="rounded-[28px] bg-white p-5 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">
                This week · Week {st.current.week} · {st.current.stage}
              </p>
              <p className="text-xs text-ink-soft">
                {tasksDone}/{st.tasks.length} done
              </p>
            </div>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">{st.current.title}</h2>
            <p className="mt-1 text-ink-soft">{st.current.summary}</p>

            <ul className="mt-5 space-y-2">
              {st.tasks.map((t) => {
                const body = (
                  <>
                    <Check done={t.done} />
                    <span className="min-w-0 flex-1">
                      <span className={`block font-medium ${t.done ? "text-ink-soft line-through" : ""}`}>{t.label}</span>
                      <span className="block text-xs text-ink-soft">{t.detail}</span>
                    </span>
                    {!t.toggle && <span aria-hidden="true" className="text-ink-soft">→</span>}
                  </>
                );
                const cls = "flex w-full items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-left text-sm hover:bg-lilac";
                return (
                  <li key={t.id}>
                    {t.toggle ? (
                      <button type="button" onClick={toggleCheckin} aria-pressed={t.done} className={cls}>
                        {body}
                      </button>
                    ) : (
                      <Link href={t.href} className={cls}>
                        {body}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href={`/student/units/${st.current.id}`}
                className="rounded-full bg-purple px-6 py-3 text-sm font-bold text-white hover:bg-purple-deep"
              >
                Continue Week {st.current.week}
              </Link>
              <p className="text-xs text-ink-soft">You&apos;ll leave with: {st.current.outcome}</p>
            </div>
          </section>
        ) : (
          <section className="rounded-[28px] bg-white p-6 md:p-8">
            <p className="text-4xl">🎉</p>
            <h2 className="mt-3 text-3xl font-bold">All units complete</h2>
            <p className="mt-2 text-ink-soft">
              {st.pitchDay
                ? `Get ready for ${st.pitchDay.title} on ${formatDate(st.pitchDay.date)}.`
                : "Get ready for your graduation showcase."}
            </p>
          </section>
        )}

        <div className="space-y-4">
          {/* Mentor */}
          <section className="rounded-[28px] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Your mentor</p>
            {hasMentor ? (
              <>
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cyan text-sm font-bold">
                    {initials(st.me.mentor)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold">{st.me.mentor}</p>
                    <p className="truncate text-sm text-ink-soft">{st.mentor?.expertise}</p>
                  </div>
                </div>
                <p className="mt-3 rounded-2xl bg-mist px-4 py-3 text-sm">
                  Next check-in: <b>{st.nextCheckin ? formatDate(st.nextCheckin).split(",")[0] : CHECKIN.label}</b>, {CHECKIN.time}
                </p>
                {st.mentor?.email && (
                  <a
                    href={`mailto:${st.mentor.email}?subject=${encodeURIComponent(`SIYS check-in from ${firstName}`)}`}
                    className="mt-3 block rounded-full border border-ink/20 py-2.5 text-center text-sm font-bold hover:border-ink"
                  >
                    Message {st.me.mentor.split(" ")[0]}
                  </a>
                )}
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-soft">Your mentor will be announced in Week 1.</p>
            )}
          </section>

          {/* Events */}
          <section className="rounded-[28px] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Coming up</p>
            <ul className="mt-3 space-y-4">
              {st.events.slice(0, 3).map((e) => {
                const [mon, day] = formatDate(e.date).split(",")[0].split(" ");
                return (
                  <li key={e.id} className="flex gap-3 text-sm">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lilac text-center leading-none">
                      <span>
                        <span className="block text-[10px] font-bold uppercase text-purple-deep">{mon}</span>
                        <span className="block text-base font-bold">{day}</span>
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium">{e.title}</p>
                      <p className="text-xs text-ink-soft">
                        {e.time} · {e.location}
                      </p>
                      {e.description && <p className="mt-1 line-clamp-2 text-xs leading-relaxed">{e.description}</p>}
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
                    </div>
                  </li>
                );
              })}
              {!st.events.length && <li className="text-sm text-ink-soft">Nothing scheduled yet.</li>}
            </ul>
          </section>
        </div>
      </div>

      {process.env.NODE_ENV === "development" && (
        <DemoNote>Demo mode: you are signed in as a sample student. Your answers are saved in this browser.</DemoNote>
      )}
    </div>
  );
}

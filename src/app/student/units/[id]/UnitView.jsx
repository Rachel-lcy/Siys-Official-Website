"use client";

import { useState } from "react";
import Link from "next/link";
import { inputClass } from "@/components/ui";
import { updateStore, useStore, useToday } from "@/lib/store";
import { units } from "@/lib/units";
import { studentState } from "../../progress";

export function UnitView({ unit }) {
  const data = useStore();
  const now = useToday();
  const st = studentState(data, now);
  const [celebrate, setCelebrate] = useState(false);
  const progress = data.me.progress[unit.id] || { done: false, answers: {} };
  const [drafts, setDrafts] = useState({});
  const [saved, setSaved] = useState(false);
  const next = units.find((u) => Number(u.id) === Number(unit.id) + 1);

  const value = (i) => drafts[i] ?? progress.answers[i] ?? "";

  function save(markDone) {
    updateStore((d) => {
      const p = d.me.progress[unit.id] || { done: false, answers: {} };
      unit.questions.forEach((_, i) => {
        if (drafts[i] !== undefined) p.answers[i] = drafts[i];
      });
      if (markDone !== undefined) p.done = markDone;
      d.me.progress[unit.id] = p;
    });
    setDrafts({});
    setSaved(true);
    if (markDone) setCelebrate(true);
  }

  // A unit stays closed until the one before it is complete (see UNLOCK_IN_ORDER in units.js)
  if (st.unitStatus(unit) === "locked") {
    return (
      <div className="mx-auto max-w-lg space-y-4 rounded-[28px] bg-white p-8 text-center">
        <p className="text-4xl">🔒</p>
        <h1 className="text-2xl font-bold">Week {unit.week} isn&apos;t open yet</h1>
        <p className="text-ink-soft">
          Finish {st.current ? `Week ${st.current.week}, ${st.current.title},` : "the unit before it"} to unlock {unit.title}.
        </p>
        {st.current && (
          <Link
            href={`/student/units/${st.current.id}`}
            className="inline-block rounded-full bg-purple px-6 py-3 text-sm font-bold text-white hover:bg-purple-deep"
          >
            Go to Week {st.current.week}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/student/units" className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink">
        <span aria-hidden="true">←</span> All units
      </Link>

      {celebrate && (
        <div role="status" className="flex flex-wrap items-center gap-4 rounded-[24px] bg-spark p-5">
          <span className="text-3xl" aria-hidden="true">🎉</span>
          <div className="min-w-0 flex-1">
            <p className="font-bold">Week {unit.week} complete!</p>
            <p className="text-sm">You now have: {unit.outcome}. Your mentor can see your progress.</p>
          </div>
          {next && (
            <Link href={`/student/units/${next.id}`} className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white">
              Start Week {next.week} →
            </Link>
          )}
        </div>
      )}

      <div className="grid gap-3 lg:grid-cols-[1fr_1.2fr]">
        <section className="space-y-6 rounded-[28px] bg-lilac p-7 md:p-10">
          <p className="text-xs uppercase tracking-wider text-ink-soft">Week {unit.week} · {unit.stage}</p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{unit.title}</h1>
          <p className="rounded-2xl bg-white/70 px-4 py-3 text-sm">
            You&apos;ll leave with: <b>{unit.outcome}</b>
          </p>
          <div className="space-y-4">
            {unit.lesson.map((para) => (
              <p key={para} className="leading-relaxed">{para}</p>
            ))}
          </div>
          {progress.done && <p className="inline-block rounded-full bg-[#dff3e4] px-4 py-2 text-sm text-[#1f6b35]">Unit completed</p>}
        </section>

        <section className="space-y-6 rounded-[28px] bg-white p-7 md:p-10">
          <h2 className="text-2xl font-bold">Worksheet</h2>
          {unit.questions.map((q, i) => (
            <label key={q} className="block space-y-2">
              <span className="flex gap-3 text-sm font-medium">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple text-xs text-white">{i + 1}</span>
                {q}
              </span>
              <textarea
                rows={3}
                className={inputClass}
                value={value(i)}
                onChange={(e) => {
                  setDrafts((d) => ({ ...d, [i]: e.target.value }));
                  setSaved(false);
                }}
              />
            </label>
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => save()} className="rounded-full border border-ink px-6 py-3 text-sm font-medium hover:bg-mist">
              Save answers
            </button>
            {progress.done ? (
              <button type="button" onClick={() => save(false)} className="text-sm underline underline-offset-4">
                Mark as not done
              </button>
            ) : (
              <button type="button" onClick={() => save(true)} className="rounded-full bg-purple px-6 py-3 text-sm font-bold text-white hover:bg-purple-deep">
                Save and complete unit
              </button>
            )}
            {saved && <span className="text-sm text-[#1f6b35]" role="status">Saved</span>}
          </div>
          {progress.done && next && (
            <Link href={`/student/units/${next.id}`} className="inline-block text-sm font-medium underline underline-offset-4">
              Next: Week {next.week}, {next.title}
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { inputClass } from "@/components/ui";
import { updateStore, useStore } from "@/lib/store";
import { units } from "@/lib/units";

export function UnitView({ unit }) {
  const data = useStore();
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
  }

  return (
    <div className="space-y-6">
      <Link href="/student/units" className="inline-block text-sm underline underline-offset-4">Back to all units</Link>

      <div className="grid gap-3 lg:grid-cols-[1fr_1.2fr]">
        <section className="space-y-6 rounded-[28px] bg-lilac p-7 md:p-10">
          <p className="text-xs uppercase tracking-wider text-ink-soft">Week {unit.week} · {unit.stage}</p>
          <h1 className="text-5xl">
            <span className="headline block">{unit.title}</span>
          </h1>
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
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">{i + 1}</span>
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
              <button type="button" onClick={() => save(true)} className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-black">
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

"use client";

import Link from "next/link";
import { formatDate, useStore, useToday } from "@/lib/store";
import { units } from "@/lib/units";
import { studentState } from "../progress";

const label = { done: "Completed", current: "This week", open: "Open", locked: "Locked" };

export default function UnitsPage() {
  const data = useStore();
  const now = useToday();
  const st = studentState(data, now);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-ink-soft">
          {st.doneCount} of {units.length} complete
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-5xl">
          Dream it. Plan it. <span className="headline-italic font-normal">Build it.</span>
        </h1>
      </div>

      <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {units.map((u, i) => {
          const status = st.unitStatus(u);
          const locked = status === "locked";
          const current = status === "current";
          const answered = st.answeredIn(u);
          const inner = (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-bold uppercase tracking-wider ${current ? "text-spark" : "text-ink-soft"}`}>
                  Week {u.week} · {u.stage}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    status === "done"
                      ? "bg-[#dff3e4] text-[#1f6b35]"
                      : current
                        ? "bg-spark text-ink"
                        : "bg-mist text-ink-soft"
                  }`}
                >
                  {locked ? "🔒 " : status === "done" ? "✓ " : ""}
                  {label[status]}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold leading-tight">{u.title}</h2>
                <p className={`mt-1 text-sm ${current ? "text-white/75" : "text-ink-soft"}`}>{u.summary}</p>
              </div>
              <div className={`space-y-2 border-t pt-4 text-xs ${current ? "border-white/15" : "border-black/10"}`}>
                <p>
                  <span className={current ? "text-white/60" : "text-ink-soft"}>You&apos;ll leave with: </span>
                  <b>{u.outcome}</b>
                </p>
                {locked ? (
                  <p className="text-ink-soft">Opens when you finish Week {units[i - 1].week}.</p>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className={`h-1.5 flex-1 overflow-hidden rounded-full ${current ? "bg-white/15" : "bg-mist"}`}>
                      <span
                        className={`block h-full rounded-full ${current ? "bg-spark" : "bg-purple"}`}
                        style={{ width: `${(answered / u.questions.length) * 100}%` }}
                      />
                    </span>
                    <span className={current ? "text-white/70" : "text-ink-soft"}>
                      {answered}/{u.questions.length} answered
                    </span>
                  </div>
                )}
              </div>
            </>
          );
          const cls = `flex h-full flex-col justify-between gap-6 rounded-[24px] p-6 ${
            current ? "bg-ink text-white" : locked ? "bg-white/50" : "bg-white"
          }`;
          return (
            <li key={u.id}>
              {locked ? (
                <div className={cls} aria-disabled="true">
                  {inner}
                </div>
              ) : (
                <Link href={`/student/units/${u.id}`} className={`${cls} transition-transform hover:-translate-y-0.5`}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}

        {/* The goal at the end of the program */}
        <li className="flex flex-col justify-between gap-6 rounded-[24px] bg-spark p-6">
          <span className="text-xs font-bold uppercase tracking-wider">The finish line</span>
          <div>
            <h2 className="text-2xl font-bold leading-tight">Pitch day 🎤</h2>
            <p className="mt-1 text-sm">
              {st.pitchDay
                ? `${formatDate(st.pitchDay.date)} · ${st.pitchDay.location}`
                : "Present your idea to judges, family and the community."}
            </p>
          </div>
          {st.daysToPitch !== null && (
            <p className="border-t border-ink/15 pt-4 text-xs">
              <b className="text-base">{st.daysToPitch}</b> days to go
            </p>
          )}
        </li>
      </ol>
    </div>
  );
}

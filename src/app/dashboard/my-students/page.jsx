"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate, useStore, useToday } from "@/lib/store";
import { units } from "@/lib/units";
import { Avatar, Drawer, PageHeader } from "../parts";
import { TOTAL_UNITS, daysSince, sessionOf, sharedJournalsOf, stageOf, studentsOf } from "../people";

const stageStyle = {
  active: "bg-[#d7f4fd] text-[#0b5a72]",
  "at risk": "bg-[#fdecd9] text-[#8a4b0f]",
  graduated: "bg-[#dff3e4] text-[#1f6b35]",
};

// A mentor's own students. No contact details, guardians or other students: those stay with the SIYS team.
export default function MyStudentsPage() {
  const data = useStore();
  const now = useToday();
  const { mentor } = sessionOf(data);
  const [selectedId, setSelectedId] = useState(null);
  const mine = studentsOf(data)
    .filter((s) => s.mentor === mentor?.name)
    .sort((a, b) => a.unitsDone - b.unitsDone);
  const selected = mine.find((s) => s.id === selectedId) || null;
  const shared = selected ? sharedJournalsOf(data, selected.id) : [];

  return (
    <div className="space-y-6">
      <PageHeader title="My students" meta={`${mine.length} matched with you`} />

      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {mine.map((s) => {
          const stage = stageOf(s, now);
          const journals = sharedJournalsOf(data, s.id).length;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setSelectedId(s.id)}
                className="flex h-full w-full flex-col gap-4 rounded-[24px] bg-white p-5 text-left transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} size="h-11 w-11 text-sm" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{s.name}</p>
                    <p className="text-xs text-ink-soft">{s.cohort}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${stageStyle[stage]}`}>{stage}</span>
                </div>
                <div>
                  <div className="flex gap-1" aria-hidden="true">
                    {units.map((u, i) => (
                      <span key={u.id} className={`h-1.5 flex-1 rounded-full ${i < s.unitsDone ? "bg-purple" : "bg-mist"}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-ink-soft">
                    {s.unitsDone} of {TOTAL_UNITS} units
                    {stage !== "graduated" && ` · last active ${daysSince(s.lastActive, now)} days ago`}
                    {journals > 0 && ` · ${journals} shared journal${journals > 1 ? "s" : ""}`}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
        {!mine.length && <li className="rounded-[24px] bg-white p-8 text-sm text-ink-soft">No students matched with you yet.</li>}
      </ul>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        label={selected ? `Student ${selected.name}` : undefined}
        header={
          selected && (
            <div className="flex items-start gap-4">
              <Avatar name={selected.name} size="h-12 w-12 text-base" />
              <div>
                <h2 className="text-xl font-bold">{selected.name}</h2>
                <p className="text-sm text-ink-soft">{selected.cohort} cohort</p>
              </div>
            </div>
          )
        }
      >
        {selected && (
          <>
            {stageOf(selected, now) === "at risk" && (
              <p className="rounded-2xl bg-[#fdecd9] px-4 py-3 text-sm text-[#8a4b0f]">
                <b>No activity for {daysSince(selected.lastActive, now)} days.</b> Raise it at your next check-in, or tell the
                SIYS team if you&apos;re worried.
              </p>
            )}
            <div>
              <p className="text-sm text-ink-soft">Units</p>
              <ol className="mt-2 space-y-2">
                {units.map((u, i) => {
                  const done = i < selected.unitsDone;
                  return (
                    <li key={u.id} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-2.5 text-sm">
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                          done ? "bg-purple text-white" : "bg-white text-ink-soft"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </span>
                      <span className={done ? "font-medium" : "text-ink-soft"}>{u.title}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div>
              <p className="text-sm text-ink-soft">Journals shared with you</p>
              {shared.length ? (
                <ul className="mt-2 space-y-2">
                  {shared.map((j) => (
                    <li key={j.id} className="rounded-2xl bg-mist px-4 py-3 text-sm">
                      <p className="text-xs text-ink-soft">{formatDate(j.date)}</p>
                      <p className="mt-1 line-clamp-3">{j.text}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 rounded-2xl bg-mist px-4 py-3 text-sm text-ink-soft">Nothing shared with you yet.</p>
              )}
              {shared.length > 0 && (
                <Link href="/dashboard/journals" className="mt-2 inline-block text-sm font-bold text-purple-deep underline underline-offset-4">
                  Leave a note →
                </Link>
              )}
            </div>
            <p className="rounded-2xl border border-black/10 px-4 py-3 text-xs text-ink-soft">
              Contact details and private journals stay with the SIYS team. Talk with your student at your weekly check-in.
            </p>
          </>
        )}
      </Drawer>
    </div>
  );
}

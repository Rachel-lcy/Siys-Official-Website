"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { units } from "@/lib/units";

export default function UnitsPage() {
  const data = useStore();
  const currentId = units.find((u) => !data.me.progress[u.id]?.done)?.id;

  return (
    <div className="space-y-6">
      <h1 className="text-5xl md:text-6xl">
        <span className="headline block">Dream it. Plan it.</span>
        <span className="headline-italic block">build it.</span>
      </h1>
      <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {units.map((u) => {
          const done = data.me.progress[u.id]?.done;
          const current = u.id === currentId;
          return (
            <li key={u.id}>
              <Link
                href={`/student/units/${u.id}`}
                className={`flex h-full min-h-56 flex-col justify-between gap-6 rounded-[24px] p-6 transition-transform hover:-translate-y-0.5 ${
                  current ? "bg-ink text-white" : done ? "bg-white" : "bg-white/60"
                }`}
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-wider">
                  <span className={current ? "text-cyan" : "text-ink-soft"}>Week {u.week} · {u.stage}</span>
                  <span
                    className={`rounded-full px-3 py-1 normal-case tracking-normal ${
                      done ? "bg-[#dff3e4] text-[#1f6b35]" : current ? "bg-white text-ink" : "bg-mist text-ink-soft"
                    }`}
                  >
                    {done ? "Completed" : current ? "In progress" : "Up next"}
                  </span>
                </div>
                <div>
                  <h2 className="headline text-3xl">{u.title}</h2>
                  <p className={`mt-2 text-sm ${current ? "text-white/70" : "text-ink-soft"}`}>{u.summary}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

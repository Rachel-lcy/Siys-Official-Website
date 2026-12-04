"use client";

import { useState } from "react";
import { checkBeforePosting } from "@/lib/community";
import { formatDate, newId, today, updateStore, useStore } from "@/lib/store";
import { Avatar, PageHeader, StatusTabs } from "../parts";
import { sessionOf, sharedJournalsOf, studentsOf } from "../people";

// Journal entries students chose to share with their mentor. Mentors can leave an encouraging note.
export default function SharedJournalsPage() {
  const data = useStore();
  const { mentor } = sessionOf(data);
  const [tab, setTab] = useState("waiting");
  const [drafts, setDrafts] = useState({});
  const [notes, setNotes] = useState({});

  const mine = studentsOf(data).filter((s) => s.mentor === mentor?.name);
  const entries = mine
    .flatMap((s) => sharedJournalsOf(data, s.id).map((j) => ({ ...j, student: s })))
    .sort((a, b) => b.date.localeCompare(a.date));
  const groups = {
    waiting: entries.filter((j) => !(j.comments || []).length),
    all: entries,
  };

  function send(entry) {
    const text = (drafts[entry.id] || "").trim();
    if (!text) return;
    const found = checkBeforePosting(text);
    if (found.length && !notes[entry.id]) return setNotes((n) => ({ ...n, [entry.id]: found }));
    updateStore((d) => {
      const j = d.me.journal.find((x) => x.id === entry.id);
      if (j) (j.comments ||= []).push({ id: newId("c"), authorId: mentor.id, author: mentor.name, role: "mentor", date: today(), text });
    });
    setDrafts((d) => ({ ...d, [entry.id]: "" }));
    setNotes((n) => ({ ...n, [entry.id]: null }));
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Shared journals" meta="Only entries your students chose to share with you" />
      <StatusTabs options={["waiting", "all"]} value={tab} onChange={setTab} count={(t) => groups[t].length} />

      <ul className="space-y-3">
        {groups[tab].map((j) => (
          <li key={j.id} className="rounded-[24px] bg-white p-5">
            <div className="flex items-center gap-3">
              <Avatar name={j.student.name} />
              <div>
                <p className="font-bold">{j.student.name}</p>
                <p className="text-xs text-ink-soft">
                  {formatDate(j.date)}
                  {j.unit && ` · ${j.unit}`}
                </p>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line leading-relaxed">{j.text}</p>

            {(j.comments || []).map((c) => (
              <p key={c.id} className="mt-3 rounded-2xl bg-lilac px-4 py-3 text-sm">
                <b>{c.author === mentor?.name ? "You" : c.author}:</b> {c.text}
              </p>
            ))}

            <div className="mt-4 flex gap-2 border-t border-black/10 pt-4">
              <input
                aria-label={`Note for ${j.student.name}`}
                value={drafts[j.id] || ""}
                onChange={(e) => {
                  setDrafts((d) => ({ ...d, [j.id]: e.target.value }));
                  setNotes((n) => ({ ...n, [j.id]: null }));
                }}
                onKeyDown={(e) => e.key === "Enter" && send(j)}
                placeholder={`A note for ${j.student.name.split(" ")[0]}…`}
                className="min-w-0 flex-1 rounded-full border border-black/15 px-4 py-2 text-sm outline-none focus:border-purple"
              />
              {/* Greyed out until there is something to send */}
              <button
                type="button"
                onClick={() => send(j)}
                disabled={!(drafts[j.id] || "").trim()}
                className="rounded-full bg-purple px-4 py-2 text-xs font-bold text-white hover:bg-purple-deep disabled:cursor-not-allowed disabled:bg-black/15 disabled:text-ink-soft"
              >
                {notes[j.id] ? "Send anyway" : "Send"}
              </button>
            </div>
            {notes[j.id]?.map((n) => (
              <p key={n} className="mt-2 rounded-2xl bg-[#fdecd9] px-3 py-2 text-xs text-[#8a4b0f]">
                {n}
              </p>
            ))}
          </li>
        ))}
        {!groups[tab].length && (
          <li className="rounded-[24px] bg-white p-10 text-center text-sm text-ink-soft">
            {tab === "waiting" ? "You're all caught up. 🎉" : "Nothing shared with you yet."}
          </li>
        )}
      </ul>
    </div>
  );
}
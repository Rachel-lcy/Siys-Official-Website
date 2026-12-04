"use client";

import { useRef, useState } from "react";
import { inputClass } from "@/components/ui";
import { formatDate, newId, today, updateStore, useStore, useToday } from "@/lib/store";
import { studentState } from "../progress";

// Sentence starters for anyone staring at an empty box
const prompts = ["This week I tried…", "I got stuck on…", "Something that surprised me…", "I'm proud that…", "Next week I want to…"];

export default function JournalPage() {
  const data = useStore();
  const now = useToday();
  const st = studentState(data, now);
  const mentorFirst = st.me?.mentor && st.me.mentor !== "Not assigned" ? st.me.mentor.split(" ")[0] : null;
  const [text, setText] = useState("");
  const [share, setShare] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const box = useRef(null);

  function addPrompt(p) {
    const starter = p.replace("…", " ");
    setText((t) => (t.trim() ? `${t.trimEnd()}\n${starter}` : starter));
    setError("");
    requestAnimationFrame(() => {
      box.current?.focus();
      box.current?.setSelectionRange(box.current.value.length, box.current.value.length);
    });
  }

  function add(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write something first. Tap a prompt above if you're not sure how to start.");
      return;
    }
    updateStore((d) => {
      d.me.journal.unshift({
        id: newId("j"),
        date: today(),
        text: text.trim(),
        shared: share,
        unit: st.current ? `Week ${st.current.week} · ${st.current.title}` : "",
      });
    });
    setText("");
    setShare(false);
    setError("");
    setSaved(true);
  }

  function toggleShare(id) {
    updateStore((d) => {
      const j = d.me.journal.find((x) => x.id === id);
      if (j) j.shared = !j.shared;
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <form onSubmit={add} noValidate className="space-y-4 rounded-[28px] bg-lilac p-5 md:p-8 lg:sticky lg:top-6">
        <div>
          <p className="text-sm text-ink-soft">{st.current ? `Week ${st.current.week} · ${st.current.title}` : "Your reflections"}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
            My <span className="headline-italic font-normal">journal</span>
          </h1>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">Need a start? Tap one</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {prompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => addPrompt(p)}
                className="rounded-full border border-white bg-white/70 px-3 py-1.5 text-sm hover:bg-white"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <textarea
          ref={box}
          rows={6}
          aria-label="New journal entry"
          className={inputClass}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
            setSaved(false);
          }}
          placeholder="Write as much or as little as you like."
        />

        {/* Private by default. The student decides what their mentor sees. */}
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3">
          <span>
            <span className="block text-sm font-bold">Share with {mentorFirst || "my mentor"}</span>
            <span className="block text-xs text-ink-soft">
              {share ? `${mentorFirst || "Your mentor"} and the SIYS team can read this entry.` : "Off: only you and the SIYS team can read it."}
            </span>
          </span>
          <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} className="peer sr-only" />
          <span
            aria-hidden="true"
            className="relative h-7 w-12 shrink-0 rounded-full bg-black/20 transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-purple peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-purple"
          />
        </label>

        {error && <p className="text-xs text-red-700">{error}</p>}
        <div className="flex items-center gap-3">
          <button type="submit" className="rounded-full bg-purple px-6 py-3 text-sm font-bold text-white hover:bg-purple-deep">
            Save entry
          </button>
          {saved && (
            <span className="text-sm text-[#1f6b35]" role="status">
              Saved ✓
            </span>
          )}
        </div>
      </form>

      <section>
        <p className="mb-3 text-sm text-ink-soft">
          {data.me.journal.length} {data.me.journal.length === 1 ? "entry" : "entries"}
        </p>
        <ul className="space-y-3">
          {data.me.journal.map((j) => (
            <li key={j.id} className="rounded-[24px] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {formatDate(j.date)}
                  {j.unit && <span className="font-normal normal-case tracking-normal"> · {j.unit}</span>}
                </p>
                <button
                  type="button"
                  onClick={() => toggleShare(j.id)}
                  title={j.shared ? "Tap to make private" : `Tap to share with ${mentorFirst || "your mentor"}`}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    j.shared ? "bg-lilac text-purple-deep" : "bg-mist text-ink-soft"
                  }`}
                >
                  {j.shared ? `👀 Shared with ${mentorFirst || "mentor"}` : "🔒 Private"}
                </button>
              </div>
              <p className="mt-2 whitespace-pre-line leading-relaxed">{j.text}</p>
            </li>
          ))}
          {!data.me.journal.length && (
            <li className="rounded-[24px] bg-white p-8 text-center text-sm text-ink-soft">
              No entries yet. Your first one can be one sentence.
            </li>
          )}
        </ul>
      </section>
    </div>
  );
}

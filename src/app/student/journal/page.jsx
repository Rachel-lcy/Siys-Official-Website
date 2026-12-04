"use client";

import { useRef, useState } from "react";
import { inputClass } from "@/components/ui";
import { VISIBILITY, checkBeforePosting, visibilityOf } from "@/lib/community";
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
  const [visibility, setVisibility] = useState("private");
  const [warning, setWarning] = useState([]);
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

  // Posting to the cohort wall also creates a wall post linked to the entry
  function wallPost(d, entry) {
    (d.posts ||= []).push({
      id: newId("p"),
      journalId: entry.id,
      cohort: st.me.cohort,
      authorId: d.me.studentId,
      author: st.me.name,
      role: "student",
      date: entry.date,
      unit: entry.unit,
      text: entry.text,
      reactions: { heart: [], fire: [], clap: [], idea: [] },
      replies: [],
      reports: 0,
      hidden: false,
    });
  }

  function add(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write something first. Tap a prompt above if you're not sure how to start.");
      return;
    }
    const found = visibility === "cohort" ? checkBeforePosting(text) : [];
    if (found.length && !warning.length) {
      setWarning(found);
      return;
    }
    updateStore((d) => {
      const entry = {
        id: newId("j"),
        date: today(),
        text: text.trim(),
        visibility,
        unit: st.current ? `Week ${st.current.week} · ${st.current.title}` : "",
      };
      d.me.journal.unshift(entry);
      if (visibility === "cohort") wallPost(d, entry);
    });
    setText("");
    setVisibility("private");
    setError("");
    setWarning([]);
    setSaved(true);
  }

  // Private and mentor-only entries can switch between the two. Posting to the wall is a separate, deliberate step.
  function toggleMentor(id) {
    updateStore((d) => {
      const j = d.me.journal.find((x) => x.id === id);
      if (j) j.visibility = visibilityOf(j) === "mentor" ? "private" : "mentor";
    });
  }

  function postToWall(id) {
    updateStore((d) => {
      const j = d.me.journal.find((x) => x.id === id);
      if (!j || visibilityOf(j) === "cohort") return;
      j.visibility = "cohort";
      wallPost(d, j);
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
            setWarning([]);
          }}
          placeholder="Write as much or as little as you like."
        />

        {/* Private by default. The student decides who sees each entry. */}
        <fieldset>
          <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-purple-deep">Who can see this?</legend>
          <div className="grid grid-cols-3 gap-2">
            {VISIBILITY.map((v) => (
              <label
                key={v.value}
                className={`cursor-pointer rounded-2xl border bg-white px-3 py-2.5 text-center has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-purple ${
                  visibility === v.value ? "border-purple ring-1 ring-purple" : "border-transparent"
                }`}
              >
                <input
                  type="radio"
                  name="visibility"
                  value={v.value}
                  checked={visibility === v.value}
                  onChange={() => {
                    setVisibility(v.value);
                    setWarning([]);
                  }}
                  className="sr-only"
                />
                <span className="block text-lg" aria-hidden="true">
                  {v.icon}
                </span>
                <span className="block text-xs font-bold">{v.value === "mentor" && mentorFirst ? mentorFirst : v.label}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            {VISIBILITY.find((v) => v.value === visibility).hint}
            {visibility === "cohort" && ". It also shows on the Community page."}
          </p>
        </fieldset>

        {warning.length > 0 && (
          <div className="space-y-1 rounded-2xl bg-[#fdecd9] px-4 py-3 text-sm text-[#8a4b0f]" role="alert">
            {warning.map((w) => (
              <p key={w}>{w}</p>
            ))}
            <p>Edit it, or save again to post anyway.</p>
          </div>
        )}
        {error && <p className="text-xs text-red-700">{error}</p>}
        <div className="flex items-center gap-3">
          <button type="submit" className="rounded-full bg-purple px-6 py-3 text-sm font-bold text-white hover:bg-purple-deep">
            {visibility === "cohort" ? (warning.length ? "Post anyway" : "Save and post") : "Save entry"}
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
                {visibilityOf(j) === "cohort" ? (
                  <span className="rounded-full bg-spark px-2.5 py-1 text-xs font-medium">🎉 On the cohort wall</span>
                ) : (
                  <span className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleMentor(j.id)}
                      title={visibilityOf(j) === "mentor" ? "Tap to make private" : `Tap to share with ${mentorFirst || "your mentor"}`}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        visibilityOf(j) === "mentor" ? "bg-lilac text-purple-deep" : "bg-mist text-ink-soft"
                      }`}
                    >
                      {visibilityOf(j) === "mentor" ? `👀 ${mentorFirst || "Mentor"} can see` : "🔒 Only me"}
                    </button>
                    <button
                      type="button"
                      onClick={() => postToWall(j.id)}
                      className="text-xs font-bold text-purple-deep underline underline-offset-4"
                    >
                      Post to wall
                    </button>
                  </span>
                )}
              </div>
              <p className="mt-2 whitespace-pre-line leading-relaxed">{j.text}</p>
              {(j.comments || []).map((c) => (
                <p key={c.id} className="mt-3 rounded-2xl bg-lilac px-4 py-3 text-sm">
                  <b>💬 {c.author}</b> <span className="text-xs text-ink-soft">· {formatDate(c.date)}</span>
                  <br />
                  {c.text}
                </p>
              ))}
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

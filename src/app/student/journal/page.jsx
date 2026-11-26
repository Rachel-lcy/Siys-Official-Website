"use client";

import { useState } from "react";
import { inputClass } from "@/components/ui";
import { formatDate, newId, today, updateStore, useStore } from "@/lib/store";

export default function JournalPage() {
  const data = useStore();
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function add(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write something first.");
      return;
    }
    updateStore((d) => {
      d.me.journal.unshift({ id: newId("j"), date: today(), text: text.trim() });
    });
    setText("");
    setError("");
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_1.3fr]">
      <form onSubmit={add} noValidate className="space-y-5 self-start rounded-[28px] bg-lilac p-7 md:p-10">
        <h1 className="text-5xl">
          <span className="headline block">My</span>
          <span className="headline-italic block">journal</span>
        </h1>
        <p className="text-sm leading-relaxed">What did you try this week? What surprised you? Only you and the SIYS team can see this.</p>
        <textarea
          rows={6}
          aria-label="New journal entry"
          className={inputClass}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
          }}
          placeholder="This week I..."
        />
        {error && <p className="text-xs text-red-700">{error}</p>}
        <button type="submit" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">Add entry</button>
      </form>

      <ul className="space-y-3">
        {data.me.journal.map((j) => (
          <li key={j.id} className="rounded-[24px] bg-white p-6">
            <p className="text-xs uppercase tracking-wider text-ink-soft">{formatDate(j.date)}</p>
            <p className="mt-2 leading-relaxed">{j.text}</p>
          </li>
        ))}
        {!data.me.journal.length && <li className="rounded-[24px] bg-white p-8 text-center text-sm text-ink-soft">No entries yet.</li>}
      </ul>
    </div>
  );
}

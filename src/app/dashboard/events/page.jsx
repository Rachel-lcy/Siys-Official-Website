"use client";

import { useState } from "react";
import { Field, inputClass } from "@/components/ui";
import { formatDate, newId, updateStore, useStore, useToday } from "@/lib/store";

const blank = { title: "", date: "", time: "", location: "", type: "Program" };

export default function EventsPage() {
  const data = useStore();
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const now = useToday();
  const events = [...data.events].sort((a, b) => a.date.localeCompare(b.date));

  function add(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.date) {
      setError("Enter a title and a date.");
      return;
    }
    updateStore((d) => {
      d.events.push({ id: newId("e"), ...form, title: form.title.trim(), time: form.time || "Time to be confirmed", location: form.location || "Location to be confirmed" });
    });
    setForm(blank);
    setError("");
  }

  function remove(id) {
    updateStore((d) => {
      d.events = d.events.filter((x) => x.id !== id);
    });
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-ink-soft">{events.filter((e) => e.date >= now).length} upcoming</p>
        <h1 className="mt-1 text-4xl md:text-5xl"><span className="headline">Events</span></h1>
      </header>

      <div className="grid gap-3 xl:grid-cols-[1.6fr_1fr]">
        <ul className="space-y-3">
          {events.map((e) => (
            <li key={e.id} className={`flex items-center gap-4 rounded-[24px] bg-white p-4 ${e.date < now ? "opacity-60" : ""}`}>
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-lilac text-center text-xs font-bold leading-tight">
                {formatDate(e.date).split(",")[0]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-wider text-ink-soft">{e.type}{e.date < now ? " · Past" : ""}</p>
                <p className="truncate font-bold">{e.title}</p>
                <p className="truncate text-sm text-ink-soft">{e.time} · {e.location}</p>
              </div>
              <button type="button" onClick={() => remove(e.id)} className="rounded-full border border-black/20 px-4 py-2 text-xs hover:border-red-700 hover:text-red-700" aria-label={`Delete ${e.title}`}>
                Delete
              </button>
            </li>
          ))}
          {!events.length && <li className="rounded-[24px] bg-white p-8 text-center text-sm text-ink-soft">No events yet. Add the first one.</li>}
        </ul>

        <form onSubmit={add} noValidate className="space-y-4 self-start rounded-[24px] bg-white p-6">
          <h2 className="text-lg font-bold">Add an event</h2>
          <Field label="Title">
            <input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Spring cohort info session" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <input type="date" className={inputClass} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </Field>
            <Field label="Time">
              <input className={inputClass} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="6:00 pm" />
            </Field>
          </div>
          <Field label="Location">
            <input className={inputClass} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Online" />
          </Field>
          <Field label="Type">
            <select className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>Program</option>
              <option>Info session</option>
              <option>Volunteers</option>
              <option>Graduation</option>
              <option>Community</option>
            </select>
          </Field>
          {error && <p className="text-xs text-red-700">{error}</p>}
          <button type="submit" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">Add event</button>
        </form>
      </div>
    </div>
  );
}

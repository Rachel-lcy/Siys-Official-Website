"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Field, inputClass } from "@/components/ui";
import { audienceOf, formatDate, newId, updateStore, useStore, useToday } from "@/lib/store";
import { Drawer, PageHeader, StatusTabs, searchClass, selectClass } from "../parts";

// Who each event is for. The colour shows up on the date tile and the type label.
const types = {
  Program: "bg-lilac text-purple-deep",
  "Info session": "bg-[#d7f4fd] text-[#0b5a72]",
  Volunteers: "bg-[#fde7f1] text-[#a3195b]",
  Graduation: "bg-[#dff3e4] text-[#1f6b35]",
  Community: "bg-[#fdecd9] text-[#8a4b0f]",
};
const blank = { title: "", date: "", time: "", location: "", type: "Program", audience: "everyone", description: "", link: "" };

const audiences = [
  { value: "everyone", label: "Everyone", hint: "Students, volunteers and the public" },
  { value: "students", label: "Students", hint: "Only shows in the student area" },
  { value: "volunteers", label: "Volunteers", hint: "Hidden from students" },
];
const audienceLabel = { everyone: "Everyone", students: "Students only", volunteers: "Volunteers only" };

function daysUntil(iso, now) {
  return Math.round((new Date(`${iso}T12:00:00`) - new Date(`${now}T12:00:00`)) / 86400000);
}

function whenLabel(iso, now) {
  if (!now) return "";
  const d = daysUntil(iso, now);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  if (d > 1 && d <= 14) return `In ${d} days`;
  return "";
}

const monthOf = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-CA", { month: "long", year: "numeric" });

// Add a new event, or edit and delete an existing one
function EventDrawer({ open, event, onClose, onSave, onDelete }) {
  // The parent gives this drawer a new key for each event, so the form starts fresh every time it opens
  const [form, setForm] = useState(() => (event ? { ...blank, ...event, audience: audienceOf(event) } : blank));
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.date) {
      setError("Enter a title and a date.");
      return;
    }
    if (form.link.trim() && !/^https?:\/\/\S+$/.test(form.link.trim())) {
      setError("The link should start with https://");
      return;
    }
    onSave({
      ...form,
      title: form.title.trim(),
      time: form.time.trim() || "Time to be confirmed",
      location: form.location.trim() || "Location to be confirmed",
      description: form.description.trim(),
      link: form.link.trim(),
    });
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      label={event ? `Edit ${event.title}` : "Add an event"}
      header={
        <div>
          <h2 className="text-xl font-bold">{event ? "Edit event" : "Add an event"}</h2>
          <p className="text-sm text-ink-soft">Choose who sees it under &ldquo;Who can see it&rdquo;.</p>
        </div>
      }
      footer={
        event && (
          <div className="flex items-center justify-between gap-3">
            {confirming ? (
              <>
                <span className="text-sm">Delete this event?</span>
                <span className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="rounded-full border border-black/15 px-4 py-2 text-sm"
                  >
                    Keep it
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(event.id)}
                    className="rounded-full bg-[#8f2424] px-4 py-2 text-sm font-bold text-white"
                  >
                    Delete
                  </button>
                </span>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="text-sm text-[#8f2424] underline underline-offset-4"
              >
                Delete event
              </button>
            )}
          </div>
        )
      }
    >
      <form id="event-form" onSubmit={submit} noValidate className="space-y-4">
        <Field label="Title">
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Spring cohort info session"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date">
            <input type="date" className={inputClass} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </Field>
          <Field label="Time">
            <input
              className={inputClass}
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              placeholder="6:00 pm"
            />
          </Field>
        </div>
        <Field label="Location">
          <input
            className={inputClass}
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Online or an address"
          />
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Type</legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(types).map(([t, style]) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm({ ...form, type: t, audience: t === "Volunteers" ? "volunteers" : form.audience === "volunteers" ? "everyone" : form.audience })}
                aria-pressed={form.type === t}
                className={`rounded-full px-4 py-2 text-sm ${form.type === t ? `${style} font-bold ring-2 ring-current` : "bg-mist"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
        <Field label="Description (optional)">
          <textarea
            rows={4}
            className={inputClass}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="What happens, who it's for and anything to bring"
          />
        </Field>
        <Field label="Online link or RSVP (optional)">
          <input
            type="url"
            className={inputClass}
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            placeholder="https://zoom.us/j/..."
          />
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Who can see it</legend>
          <div className="grid gap-2">
            {audiences.map((a) => (
              <label
                key={a.value}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-purple ${
                  form.audience === a.value ? "border-purple bg-lilac" : "border-black/15"
                }`}
              >
                <input
                  type="radio"
                  name="audience"
                  value={a.value}
                  checked={form.audience === a.value}
                  onChange={() => setForm({ ...form, audience: a.value })}
                  className="accent-purple"
                />
                <span>
                  <span className="block font-bold">{a.label}</span>
                  <span className="block text-xs text-ink-soft">{a.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {error && <p className="text-xs text-red-700">{error}</p>}
        <button type="submit" className="w-full rounded-full bg-purple py-3 text-sm font-bold text-white hover:bg-purple-deep">
          {event ? "Save changes" : "Add event"}
        </button>
      </form>
    </Drawer>
  );
}

export default function EventsPage() {
  // useSearchParams needs a Suspense boundary in the App Router
  return (
    <Suspense>
      <Events />
    </Suspense>
  );
}

function Events() {
  const data = useStore();
  const now = useToday();
  // The Overview "Add event" button links here with ?new=1
  const startAdding = useSearchParams().get("new") === "1";
  const [when, setWhen] = useState("upcoming");
  const [type, setType] = useState("all");
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [adding, setAdding] = useState(startAdding);

  const isPast = (e) => now && e.date < now;
  const q = query.trim().toLowerCase();
  const rows = data.events
    .filter((e) => (when === "upcoming" ? !isPast(e) : isPast(e)))
    .filter((e) => type === "all" || e.type === type)
    .filter((e) => !q || `${e.title} ${e.location}`.toLowerCase().includes(q))
    .sort((a, b) => (when === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));

  // Group the list under month headings
  const groups = [];
  rows.forEach((e) => {
    const m = monthOf(e.date);
    if (groups.at(-1)?.month !== m) groups.push({ month: m, events: [] });
    groups.at(-1).events.push(e);
  });

  const upcomingCount = data.events.filter((e) => !isPast(e)).length;
  const editing = data.events.find((e) => e.id === editingId) || null;

  function save(fields) {
    updateStore((d) => {
      if (editing) {
        const ev = d.events.find((x) => x.id === editing.id);
        if (ev) Object.assign(ev, fields);
      } else {
        d.events.push({ id: newId("e"), ...fields });
      }
    });
    setEditingId(null);
    setAdding(false);
  }

  function remove(id) {
    updateStore((d) => {
      d.events = d.events.filter((x) => x.id !== id);
    });
    setEditingId(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Events" meta={`${upcomingCount} upcoming · ${data.events.length - upcomingCount} past`}>
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="rounded-full bg-purple px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-deep"
        >
          + Add event
        </button>
      </PageHeader>

      <StatusTabs
        options={["upcoming", "past"]}
        value={when}
        onChange={setWhen}
        count={(w) => (w === "upcoming" ? upcomingCount : data.events.length - upcomingCount)}
      />

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label="Search events"
          placeholder="Search title or location"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={searchClass}
        />
        <select aria-label="Type" value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
          <option value="all">All types</option>
          {Object.keys(types).map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      {groups.length ? (
        groups.map((g) => (
          <section key={g.month} className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-ink-soft">{g.month}</h2>
            <ul className="space-y-2">
              {g.events.map((e) => {
                const [mon, day] = formatDate(e.date).split(",")[0].split(" ");
                const style = types[e.type] || "bg-mist text-ink";
                const soon = whenLabel(e.date, now);
                return (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => setEditingId(e.id)}
                      className={`flex w-full items-center gap-4 rounded-[24px] bg-white p-4 text-left transition-colors hover:bg-lilac/40 ${
                        isPast(e) ? "opacity-70" : ""
                      }`}
                    >
                      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-center leading-none ${style}`}>
                        <span>
                          <span className="block text-[10px] font-bold uppercase">{mon}</span>
                          <span className="block text-xl font-bold">{day}</span>
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style}`}>{e.type}</span>
                          <span className="text-xs text-ink-soft">{audienceLabel[audienceOf(e)]}</span>
                          {soon && <span className="text-xs font-bold text-purple-deep">{soon}</span>}
                        </span>
                        <span className="mt-1 block truncate font-bold">{e.title}</span>
                        <span className="block truncate text-sm text-ink-soft">
                          {e.time} · {e.location}
                        </span>
                        {e.description && (
                          <span className="mt-1 block truncate text-xs text-ink-soft">{e.description}</span>
                        )}
                      </span>
                      <span className="hidden shrink-0 text-sm text-ink-soft sm:block">Edit →</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      ) : (
        <p className="rounded-[24px] bg-white p-10 text-center text-sm text-ink-soft">
          {when === "upcoming" ? "No upcoming events. Add the next one." : "No past events yet."}
        </p>
      )}

      <EventDrawer
        key={editing ? editing.id : adding ? "new" : "closed"}
        open={adding || Boolean(editing)}
        event={editing}
        onClose={() => {
          setAdding(false);
          setEditingId(null);
        }}
        onSave={save}
        onDelete={remove}
      />
    </div>
  );
}

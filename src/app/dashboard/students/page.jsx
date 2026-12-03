"use client";

import { useState } from "react";
import { Field, inputClass } from "@/components/ui";
import { formatDate, newId, today, updateStore, useStore, useToday } from "@/lib/store";
import { units } from "@/lib/units";
import { Avatar, Drawer, PageHeader, StatusTabs, searchClass, selectClass } from "../parts";

const TOTAL = units.length;
const AT_RISK_DAYS = 7;
const UNASSIGNED = "Not assigned";

function daysSince(iso, now) {
  if (!iso || !now) return 0;
  return Math.round((new Date(`${now}T12:00:00`) - new Date(`${iso}T12:00:00`)) / 86400000);
}

// graduated: finished every unit · at-risk: not active for a week · active: everyone else
function stageOf(s, now) {
  if (s.unitsDone >= TOTAL) return "graduated";
  if (daysSince(s.lastActive, now) >= AT_RISK_DAYS) return "at risk";
  return "active";
}

const stageStyle = {
  active: "bg-[#d7f4fd] text-[#0b5a72]",
  "at risk": "bg-[#fdecd9] text-[#8a4b0f]",
  graduated: "bg-[#dff3e4] text-[#1f6b35]",
};

function StagePill({ stage }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${stageStyle[stage]}`}>{stage}</span>;
}

function Progress({ done }) {
  return (
    <div>
      <div className="flex gap-1" aria-label={`${done} of ${TOTAL} units done`}>
        {units.map((u, i) => (
          <span key={u.id} className={`h-1.5 flex-1 rounded-full ${i < done ? "bg-purple" : "bg-mist"}`} />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-ink-soft">
        {done} of {TOTAL} units
      </p>
    </div>
  );
}

function lastActiveLabel(iso, now) {
  const d = daysSince(iso, now);
  if (!now) return formatDate(iso);
  if (d <= 0) return "Today";
  if (d === 1) return "Yesterday";
  return `${d} days ago`;
}

function StudentDrawer({ s, now, mentors, onClose, onUpdate }) {
  const stage = s ? stageOf(s, now) : null;
  return (
    <Drawer
      open={Boolean(s)}
      onClose={onClose}
      label={s ? `Student ${s.name}` : undefined}
      header={
        s && (
          <div className="flex items-start gap-4">
            <Avatar name={s.name} size="h-12 w-12 text-base" />
            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold">{s.name}</h2>
              <p className="text-sm text-ink-soft">{s.cohort} cohort</p>
              <div className="mt-2">
                <StagePill stage={stage} />
              </div>
            </div>
          </div>
        )
      }
    >
      {s && (
        <>
          {stage === "at risk" && (
            <p className="rounded-2xl bg-[#fdecd9] px-4 py-3 text-sm text-[#8a4b0f]">
              <b>No activity for {daysSince(s.lastActive, now)} days.</b> A quick check-in from their mentor can help.
            </p>
          )}

          {/* Mentor: only approved mentors with a cleared background check can be picked */}
          <div>
            <label htmlFor="mentor" className="text-sm text-ink-soft">
              Mentor
            </label>
            <select
              id="mentor"
              value={s.mentor}
              onChange={(e) => onUpdate(s.id, { mentor: e.target.value })}
              className={`${inputClass} mt-2`}
            >
              <option value={UNASSIGNED}>Not assigned</option>
              {mentors.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
              {s.mentor !== UNASSIGNED && !mentors.some((m) => m.name === s.mentor) && (
                <option value={s.mentor}>{s.mentor} (not cleared)</option>
              )}
            </select>
            <p className="mt-1.5 text-xs text-ink-soft">
              Only approved mentors with a cleared background check are listed.
            </p>
          </div>

          <div>
            <p className="text-sm text-ink-soft">Units</p>
            <ol className="mt-2 space-y-2">
              {units.map((u, i) => {
                const done = i < s.unitsDone;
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

          <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-3 text-sm">
            <dt className="text-ink-soft">Email</dt>
            <dd className="break-all">
              <a href={`mailto:${s.email}`} className="underline underline-offset-4">
                {s.email}
              </a>
            </dd>
            <dt className="text-ink-soft">Last active</dt>
            <dd>
              {lastActiveLabel(s.lastActive, now)} · {formatDate(s.lastActive)}
            </dd>
          </dl>
        </>
      )}
    </Drawer>
  );
}

// Add students: pick from accepted applications, or type details by hand
function AddDrawer({ open, onClose, accepted, cohorts, onAdd }) {
  const [form, setForm] = useState({ name: "", email: "", cohort: cohorts[0] });
  const [cohort, setCohort] = useState(cohorts[0]);
  const [error, setError] = useState("");
  const [added, setAdded] = useState("");

  function addManual(e) {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Enter a name and a valid email.");
      return;
    }
    onAdd({ name: form.name.trim(), email: form.email.trim(), cohort: form.cohort });
    setAdded(form.name.trim());
    setForm({ name: "", email: "", cohort: form.cohort });
    setError("");
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      label="Add students"
      header={
        <div>
          <h2 className="text-xl font-bold">Add students</h2>
          <p className="text-sm text-ink-soft">They get an account to log in to the student area.</p>
        </div>
      }
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold">From accepted applications</p>
          <select aria-label="Cohort for new students" value={cohort} onChange={(e) => setCohort(e.target.value)} className={selectClass}>
            {cohorts.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        {accepted.length ? (
          <ul className="mt-3 space-y-2">
            {accepted.map((a) => (
              <li key={a.id} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-sm">
                <Avatar name={a.name} size="h-8 w-8 text-[11px]" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{a.name}</span>
                  <span className="block truncate text-xs text-ink-soft">{a.email}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onAdd({ name: a.name, email: a.email, cohort });
                    setAdded(a.name);
                  }}
                  className="rounded-full bg-purple px-4 py-1.5 text-xs font-bold text-white hover:bg-purple-deep"
                >
                  Add
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl bg-mist px-4 py-3 text-sm text-ink-soft">
            Everyone accepted already has an account.
          </p>
        )}
      </div>

      <form onSubmit={addManual} noValidate className="space-y-4 border-t border-black/10 pt-6">
        <p className="text-sm font-bold">Or add someone by hand</p>
        <Field label="Name">
          <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="Email">
          <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label="Cohort">
          <select className={inputClass} value={form.cohort} onChange={(e) => setForm({ ...form, cohort: e.target.value })}>
            {cohorts.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        {error && <p className="text-xs text-red-700">{error}</p>}
        <button type="submit" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">
          Add student
        </button>
      </form>

      {added && (
        <p className="rounded-2xl bg-[#dff3e4] px-4 py-3 text-sm text-[#1f6b35]" role="status">
          {added} was added. In the live version they get an email invite.
        </p>
      )}
    </Drawer>
  );
}

export default function StudentsPage() {
  const data = useStore();
  const now = useToday();
  const [stage, setStage] = useState("all");
  const [cohort, setCohort] = useState("all");
  const [mentorFilter, setMentorFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [adding, setAdding] = useState(false);

  // The demo student's progress comes from the student area, so both views stay in sync.
  const myDone = Object.values(data.me.progress).filter((p) => p.done).length;
  const students = data.students.map((s) => (s.id === data.me.studentId ? { ...s, unitsDone: myDone } : s));

  // Newest cohorts first, plus the next one so staff can start enrolling
  const cohorts = [...new Set(["Spring 2027", ...students.map((s) => s.cohort)])];
  const mentors = data.volunteers.filter((v) => v.role === "Mentor" && v.status === "approved" && v.check === "cleared");
  const studentEmails = new Set(students.map((s) => s.email.toLowerCase()));
  const accepted = data.applications.filter((a) => a.status === "accepted" && !studentEmails.has(a.email.toLowerCase()));

  const q = query.trim().toLowerCase();
  const rows = students
    .filter((s) => stage === "all" || stageOf(s, now) === stage)
    .filter((s) => cohort === "all" || s.cohort === cohort)
    .filter((s) => mentorFilter === "all" || (mentorFilter === "none" ? s.mentor === UNASSIGNED : s.mentor !== UNASSIGNED))
    .filter((s) => !q || `${s.name} ${s.email} ${s.mentor}`.toLowerCase().includes(q));
  const selected = students.find((s) => s.id === selectedId) || null;
  const count = (st) => (st === "all" ? students.length : students.filter((s) => stageOf(s, now) === st).length);
  const unassigned = students.filter((s) => s.mentor === UNASSIGNED && s.unitsDone < TOTAL).length;
  const filtered = cohort !== "all" || mentorFilter !== "all" || q;

  function update(id, change) {
    updateStore((d) => {
      const s = d.students.find((x) => x.id === id);
      if (s) Object.assign(s, change);
    });
  }

  function add(student) {
    updateStore((d) => {
      d.students.unshift({ id: newId("s"), ...student, mentor: UNASSIGNED, unitsDone: 0, lastActive: today() });
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        meta={`${students.length} total · ${count("at risk")} at risk · ${unassigned} without a mentor`}
      >
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-deep"
        >
          + Add students
          {accepted.length > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-spark px-1.5 text-[11px] text-ink">
              {accepted.length}
            </span>
          )}
        </button>
      </PageHeader>

      <StatusTabs options={["all", "active", "at risk", "graduated"]} value={stage} onChange={setStage} count={count} />

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label="Search students"
          placeholder="Search name, email or mentor"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={searchClass}
        />
        <select aria-label="Cohort" value={cohort} onChange={(e) => setCohort(e.target.value)} className={selectClass}>
          <option value="all">All cohorts</option>
          {cohorts.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Mentor" value={mentorFilter} onChange={(e) => setMentorFilter(e.target.value)} className={selectClass}>
          <option value="all">Any mentor</option>
          <option value="none">No mentor yet</option>
          <option value="has">Has a mentor</option>
        </select>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setCohort("all");
              setMentorFilter("all");
              setQuery("");
            }}
            className="px-2 text-sm text-ink-soft underline underline-offset-4 hover:text-ink"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-[24px] bg-white">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-5 py-4 font-medium">Student</th>
              <th className="px-3 py-4 font-medium">Cohort</th>
              <th className="px-3 py-4 font-medium">Mentor</th>
              <th className="w-44 px-3 py-4 font-medium">Progress</th>
              <th className="px-3 py-4 font-medium">Last active</th>
              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => {
              const st = stageOf(s, now);
              return (
                <tr
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className={`cursor-pointer border-t border-black/5 transition-colors ${
                    selectedId === s.id ? "bg-lilac/70" : "hover:bg-lilac/40"
                  }`}
                >
                  <td className="px-5 py-3">
                    <button type="button" onClick={() => setSelectedId(s.id)} className="flex items-center gap-3 text-left">
                      <Avatar name={s.name} />
                      <span>
                        <span className="block font-medium">{s.name}</span>
                        <span className="block text-xs text-ink-soft">{s.email}</span>
                      </span>
                    </button>
                  </td>
                  <td className="px-3 py-3">{s.cohort}</td>
                  <td className="px-3 py-3">
                    {s.mentor === UNASSIGNED ? (
                      <span className="rounded-full border border-dashed border-[#c2700f] px-2.5 py-1 text-xs text-[#8a4b0f]">
                        Not assigned
                      </span>
                    ) : (
                      s.mentor
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <Progress done={s.unitsDone} />
                  </td>
                  <td className={`whitespace-nowrap px-3 py-3 ${st === "at risk" ? "font-medium text-[#8a4b0f]" : ""}`}>
                    {st === "graduated" ? <span className="text-ink-soft">—</span> : lastActiveLabel(s.lastActive, now)}
                  </td>
                  <td className="px-5 py-3">
                    <StagePill stage={st} />
                  </td>
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-ink-soft">
                  No students match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-soft">
        At risk means no activity for {AT_RISK_DAYS}+ days. Click a row to assign a mentor and see unit progress.
      </p>

      <StudentDrawer s={selected} now={now} mentors={mentors} onClose={() => setSelectedId(null)} onUpdate={update} />
      <AddDrawer
        open={adding}
        onClose={() => setAdding(false)}
        accepted={accepted}
        cohorts={cohorts}
        onAdd={add}
      />
    </div>
  );
}

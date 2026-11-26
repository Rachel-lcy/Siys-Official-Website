"use client";

import { useState } from "react";
import { Field, ProgressBar, inputClass } from "@/components/ui";
import { formatDate, newId, today, updateStore, useStore } from "@/lib/store";

export default function StudentsPage() {
  const data = useStore();
  const [form, setForm] = useState({ name: "", email: "", cohort: "Winter 2027" });
  const [error, setError] = useState("");
  const [added, setAdded] = useState("");

  // The demo student's progress comes from the student area, so both views stay in sync.
  const myDone = Object.values(data.me.progress).filter((p) => p.done).length;
  const students = data.students.map((s) => (s.id === data.me.studentId ? { ...s, unitsDone: myDone } : s));

  function add(e) {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Enter a name and a valid email.");
      return;
    }
    updateStore((d) => {
      d.students.unshift({ id: newId("s"), name: form.name.trim(), email: form.email.trim(), cohort: form.cohort, mentor: "Not assigned", unitsDone: 0, lastActive: today() });
    });
    setAdded(form.name.trim());
    setForm({ name: "", email: "", cohort: form.cohort });
    setError("");
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-ink-soft">{students.length} students</p>
        <h1 className="mt-1 text-4xl md:text-5xl"><span className="headline">Students</span></h1>
      </header>

      <div className="grid gap-3 xl:grid-cols-[1.7fr_1fr]">
        <div className="overflow-x-auto rounded-[24px] bg-white">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="px-5 py-4 font-medium">Student</th>
                <th className="px-3 py-4 font-medium">Cohort</th>
                <th className="px-3 py-4 font-medium">Mentor</th>
                <th className="w-44 px-3 py-4 font-medium">Progress</th>
                <th className="px-5 py-4 font-medium">Last active</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-t border-black/5">
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-ink-soft">{s.email}</p>
                  </td>
                  <td className="px-3 py-3.5">{s.cohort}</td>
                  <td className="px-3 py-3.5">{s.mentor}</td>
                  <td className="px-3 py-3.5">
                    <ProgressBar value={(s.unitsDone / 5) * 100} />
                    <p className="mt-1 text-xs text-ink-soft">{s.unitsDone} of 5 units{s.unitsDone === 5 ? " · Graduated" : ""}</p>
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">{formatDate(s.lastActive)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={add} noValidate className="space-y-4 self-start rounded-[24px] bg-white p-6">
          <h2 className="text-lg font-bold">Add a student account</h2>
          <p className="text-sm text-ink-soft">Accepted applicants get an account so they can log in to the student area.</p>
          <Field label="Name">
            <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Cohort">
            <select className={inputClass} value={form.cohort} onChange={(e) => setForm({ ...form, cohort: e.target.value })}>
              <option>Winter 2027</option>
              <option>Spring 2027</option>
            </select>
          </Field>
          {error && <p className="text-xs text-red-700">{error}</p>}
          {added && !error && <p className="text-xs text-[#1f6b35]" role="status">{added} was added. In the live version they get an email invite.</p>}
          <button type="submit" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">Add student</button>
        </form>
      </div>
    </div>
  );
}

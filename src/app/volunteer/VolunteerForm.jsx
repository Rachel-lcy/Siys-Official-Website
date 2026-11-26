"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, inputClass } from "@/components/ui";
import { newId, today, updateStore } from "@/lib/store";

const empty = { name: "", email: "", role: "Mentor", expertise: "", availability: "" };

export function VolunteerForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = "Enter a valid email address.";
    if (!form.expertise.trim()) found.expertise = "Tell us what you can share with youth.";
    setErrors(found);
    if (Object.keys(found).length) return;
    updateStore((data) => {
      data.volunteers.unshift({ id: newId("v"), ...form, name: form.name.trim(), email: form.email.trim(), status: "new", submitted: today() });
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div className="space-y-5" role="status">
        <h2 className="text-3xl font-bold">Thank you for stepping up</h2>
        <p className="leading-relaxed text-ink-soft">The SIYS team will email you about next steps and the next mentor orientation.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">Back to home</Link>
          <Link href="/dashboard/volunteers" className="rounded-full border border-ink px-6 py-3 text-sm font-medium">See it in the staff dashboard (demo)</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5 ">
      <h2 className="text-2xl font-bold">Volunteer sign-up</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="name@company.com" />
        </Field>
        <Field label="How would you like to help?">
          <select className={inputClass} value={form.role} onChange={(e) => set("role", e.target.value)}>
            <option>Mentor</option>
            <option>Facilitator</option>
            <option>Pitch judge</option>
            <option>Event support</option>
          </select>
        </Field>
        <Field label="Availability (optional)">
          <input className={inputClass} value={form.availability} onChange={(e) => set("availability", e.target.value)} placeholder="Weekday evenings" />
        </Field>
      </div>
      <Field label="Your experience" error={errors.expertise}>
        <textarea rows={4} className={inputClass} value={form.expertise} onChange={(e) => set("expertise", e.target.value)} placeholder="Marketing, small business, youth work, public speaking..." />
      </Field>
      <button type="submit" className="w-full rounded-full bg-purple py-3.5 text-sm font-bold text-white hover:bg-purple-deep sm:w-auto sm:px-10">
        Sign up to volunteer
      </button>
    </form>
  );
}

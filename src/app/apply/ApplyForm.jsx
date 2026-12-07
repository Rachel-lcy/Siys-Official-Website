"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, inputClass } from "@/components/ui";
import { newId, today, updateStore } from "@/lib/store";

// Program choices. `?program=financial-ai` in the URL preselects the Financial & AI edition.
export const PROGRAM_OPTIONS = {
  weekly: "Dream It · Plan It · Build It: 5-Week Weekly (1 session a week)",
  intensive: "Dream It · Plan It · Build It: 5-Day Intensive (1 hour a day)",
  "financial-ai": "DPB Financial & AI Literacy Edition (5 weeks)",
};

const empty = {
  name: "",
  email: "",
  phone: "",
  age: "",
  city: "",
  program: PROGRAM_OPTIONS.weekly,
  heard: "",
  reason: "",
  guardian: "",
  guardianEmail: "",
  consent: false,
};

function validate(f) {
  const errors = {};
  const age = Number(f.age);
  if (!f.name.trim()) errors.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) errors.email = "Enter a valid email address.";
  if (!f.age) errors.age = "Enter your age.";
  else if (age < 14 || age > 25) errors.age = "SIYS programs are for youth ages 14 to 25.";
  if (!f.reason.trim()) errors.reason = "Tell us a little about why you want to join.";
  if (age >= 14 && age < 18) {
    if (!f.guardian.trim()) errors.guardian = "A parent or guardian name is required for youth under 18.";
    if (!/^\S+@\S+\.\S+$/.test(f.guardianEmail)) errors.guardianEmail = "Enter a parent or guardian email.";
  }
  if (!f.consent) errors.consent = "Please confirm before submitting.";
  return errors;
}

export function ApplyForm({ initialProgram }) {
  const [form, setForm] = useState(() => ({ ...empty, program: PROGRAM_OPTIONS[initialProgram] ?? empty.program }));
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const minor = Number(form.age) >= 14 && Number(form.age) < 18;

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    updateStore((data) => {
      data.applications.unshift({
        id: newId("a"),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        age: Number(form.age),
        city: form.city.trim(),
        program: form.program,
        heard: form.heard,
        reason: form.reason.trim(),
        guardian: minor ? `${form.guardian.trim()} (${form.guardianEmail.trim()})` : "",
        status: "new",
        submitted: today(),
      });
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div className="space-y-5" role="status">
        <h2 className="text-3xl font-bold">Application received</h2>
        <p className="leading-relaxed text-ink-soft">
          Thanks, {form.name.split(" ")[0]}. The SIYS team will review your application and email you within a week.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">
            Back to home
          </Link>
          <Link href="/dashboard/applications" className="rounded-full border border-ink px-6 py-3 text-sm font-medium">
            See it in the staff dashboard (demo)
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <h2 className="text-2xl font-bold">Program application</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jordan Clarke" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" />
        </Field>
        <Field label="Phone (optional)">
          <input type="tel" className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="403-555-0100" />
        </Field>
        <Field label="Age" error={errors.age}>
          <input type="number" min="14" max="25" className={inputClass} value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="17" />
        </Field>
        <Field label="City">
          <input className={inputClass} value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Calgary" />
        </Field>
        <Field label="Program">
          <select className={inputClass} value={form.program} onChange={(e) => set("program", e.target.value)}>
            {Object.values(PROGRAM_OPTIONS).map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="How did you hear about SIYS? (optional)">
        <select className={inputClass} value={form.heard} onChange={(e) => set("heard", e.target.value)}>
          <option value="">Choose one</option>
          <option>School</option>
          <option>Friend</option>
          <option>Community centre</option>
          <option>Instagram</option>
          <option>LinkedIn</option>
          <option>Other</option>
        </select>
      </Field>

      <Field label="Why do you want to join?" error={errors.reason}>
        <textarea rows={4} className={inputClass} value={form.reason} onChange={(e) => set("reason", e.target.value)} placeholder="Tell us about your idea, your goals, or what you hope to learn." />
      </Field>

      {minor && (
        <div className="grid gap-5 rounded-2xl bg-lilac p-5 sm:grid-cols-2">
          <p className="text-sm sm:col-span-2">Because you are under 18, we need a parent or guardian contact.</p>
          <Field label="Parent or guardian name" error={errors.guardian}>
            <input className={inputClass} value={form.guardian} onChange={(e) => set("guardian", e.target.value)} />
          </Field>
          <Field label="Parent or guardian email" error={errors.guardianEmail}>
            <input type="email" className={inputClass} value={form.guardianEmail} onChange={(e) => set("guardianEmail", e.target.value)} />
          </Field>
        </div>
      )}

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-[#231212]" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} />
          <span>I agree that SIYS can store this information to review my application and contact me about the program.</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-700">{errors.consent}</p>}
      </div>

      <button type="submit" className="w-full rounded-full bg-purple py-3.5 text-sm font-bold text-white hover:bg-purple-deep sm:w-auto sm:px-10">
        Submit application
      </button>
    </form>
  );
}

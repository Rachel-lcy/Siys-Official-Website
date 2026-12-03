"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, inputClass } from "@/components/ui";
import { newId, today, updateStore } from "@/lib/store";

// Wording from SIYS's official "Volunteer Opportunities" list
const roles = [
  { value: "Mentor", text: "Provide mentorship and guidance to youth participants" },
  { value: "Workshop support", text: "Assist with workshops and training sessions" },
  { value: "Events & programs", text: "Support community events, programs and projects" },
  { value: "Admin & operations", text: "Help with tasks that keep our programs running smoothly" },
];

const empty = {
  name: "",
  email: "",
  role: "Mentor",
  expertise: "",
  availability: "",
};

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
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      found.email = "Enter a valid email address.";
    if (!form.expertise.trim())
      found.expertise = "Tell us what you can share with youth.";
    setErrors(found);
    if (Object.keys(found).length) return;
    updateStore((data) => {
      data.volunteers.unshift({
        id: newId("v"),
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        status: "new",
        check: "pending",
        submitted: today(),
      });
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div className="space-y-5" role="status">
        <h2 className="text-3xl font-bold">Thank you for stepping up</h2>
        <p className="leading-relaxed text-ink-soft">
          The SIYS team will email you about next steps and the next mentor
          orientation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
          >
            Back to home
          </Link>
          <Link
            href="/dashboard/volunteers"
            className="rounded-full border border-ink px-6 py-3 text-sm font-medium"
          >
            See it in the staff dashboard (demo)
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <h2 className="text-2xl font-bold">Volunteer sign-up</h2>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">
          How would you like to help?
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {roles.map((r) => {
            const active = form.role === r.value;
            return (
              <label
                key={r.value}
                className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-purple ${
                  active
                    ? "border-purple bg-lilac"
                    : "border-black/15 hover:border-purple/50"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={active}
                  onChange={() => set("role", r.value)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${active ? "border-purple" : "border-black/25"}`}
                >
                  {active && (
                    <span className="h-2.5 w-2.5 rounded-full bg-purple" />
                  )}
                </span>
                <span>
                  <span className="block font-bold">{r.value}</span>
                  <span className="block text-sm text-ink-soft">{r.text}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="name@company.com"
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Availability (optional)">
            <input
              className={inputClass}
              value={form.availability}
              onChange={(e) => set("availability", e.target.value)}
              placeholder="Weekday evenings"
            />
          </Field>
        </div>
      </div>
      <Field label="Your experience" error={errors.expertise}>
        <textarea
          rows={4}
          className={inputClass}
          value={form.expertise}
          onChange={(e) => set("expertise", e.target.value)}
          placeholder="Marketing, small business, youth work, public speaking..."
        />
      </Field>
      <button
        type="submit"
        className="w-full rounded-full bg-purple py-3.5 text-sm font-bold text-white hover:bg-purple-deep sm:w-auto sm:px-10"
      >
        Sign up to volunteer
      </button>
    </form>
  );
}

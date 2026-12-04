"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateStore, useStore } from "@/lib/store";

const inputClass = "w-full rounded-2xl border border-black/15 bg-white px-4 py-3 outline-none focus:border-ink";

function PasswordInput({ id, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative block">
      <input id={id} type={show ? "text" : "password"} required autoComplete={autoComplete} className={`${inputClass} pr-20`} />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-pressed={show}
        className="absolute inset-y-0 right-3 my-auto h-8 rounded-full px-3 text-xs font-bold text-purple-deep hover:bg-lilac"
      >
        {show ? "Hide" : "Show"}
      </button>
    </span>
  );
}

// Students: "login" (email + password) every day, "join" (adds the class code) only the first time.
// Staff: email + password only.
export function LoginForm({ role }) {
  const data = useStore();
  const router = useRouter();
  const isStudent = role === "student";
  const [mode, setMode] = useState("login");
  const [classCode, setClassCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const joining = isStudent && mode === "join";

  function switchMode(next) {
    setMode(next);
    setError("");
    setMessage("");
  }

  function submit(e) {
    e.preventDefault();
    if (joining) {
      const code = classCode.trim().toUpperCase();
      const cohort = (data.cohorts || []).find((c) => c.code === code);
      if (!code) return setError("Enter the class code from your SIYS facilitator.");
      if (!cohort) return setError("That class code doesn't match any class. Check with your SIYS facilitator.");
      if (!cohort.open) return setError(`${cohort.name} is no longer taking new students. Ask your facilitator for the current code.`);
      // DEMO: in the live version this creates the account in Supabase and links it to the cohort.
      setError("");
      setMessage(`Welcome to ${cohort.name}! Setting up your account...`);
      router.push("/student");
      return;
    }
    if (!isStudent) {
      // The Staff tab serves the SIYS team and mentors. The account decides where you land, not a separate tab.
      const v = data.volunteers.find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
      if (v) {
        if (v.role !== "Mentor" || v.status !== "approved")
          return setError("This email isn't set up as an approved mentor yet. Contact the SIYS team.");
        if (v.check !== "cleared")
          return setError("Your background check is still in progress. You can log in once it's cleared.");
      }
      // DEMO: a volunteer email signs in as that mentor, any other email as SIYS staff.
      // Live version: Supabase sign-in, then read the role from the account.
      updateStore((d) => {
        d.session = v ? { role: "mentor", volunteerId: v.id } : { role: "staff" };
      });
      setError("");
      setMessage("Signing you in...");
      router.push("/dashboard");
      return;
    }
    // DEMO: any email and password works. Replace with Supabase sign-in later.
    setError("");
    setMessage("Signing you in...");
    router.push("/student");
  }

  const demoCode = (data.cohorts || []).find((c) => c.open)?.code;

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      {joining && (
        <div className="rounded-2xl bg-lilac px-4 py-3 text-sm">
          <b>First time here?</b> Create your password and enter the class code your facilitator gave you. You only do this
          once.
        </div>
      )}

      <label className="block space-y-1.5 text-sm font-medium">
        <span>Email</span>
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder={isStudent ? "you@email.com" : "name@siys.ca or your mentor email"}
          className={inputClass}
        />
      </label>

      <div className="space-y-1.5 text-sm font-medium">
        <label htmlFor="password" className="flex items-center justify-between">
          {joining ? "Create a password" : "Password"}
          {!joining && (
            <span className="text-xs font-normal text-ink-soft">
              Forgot it? {isStudent ? "Ask your facilitator." : "Contact the SIYS team."}
            </span>
          )}
        </label>
        <PasswordInput id="password" autoComplete={joining ? "new-password" : "current-password"} />
      </div>

      {joining && (
        <label className="block space-y-1.5 text-sm font-medium">
          <span>Class code</span>
          <input
            value={classCode}
            onChange={(e) => {
              setClassCode(e.target.value);
              setError("");
            }}
            autoComplete="off"
            autoCapitalize="characters"
            placeholder="e.g. WINTER27-7QMP"
            aria-describedby="class-code-help"
            aria-invalid={error ? "true" : undefined}
            className={`${inputClass} uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal`}
          />
          <span id="class-code-help" className="block text-xs font-normal text-ink-soft">
            Your facilitator shares it on the first day. Everyone in your class uses the same code.
          </span>
        </label>
      )}

      {error && (
        <p className="text-xs text-red-700" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="w-full rounded-full bg-purple py-3 text-sm font-bold text-white hover:bg-purple-deep">
        {joining ? "Join my class" : isStudent ? "Log in to my learning" : "Log in"}
      </button>

      {isStudent && (
        <p className="text-center text-sm text-ink-soft">
          {joining ? "Already joined? " : "First time here? "}
          <button
            type="button"
            onClick={() => switchMode(joining ? "login" : "join")}
            className="font-bold text-purple-deep underline underline-offset-4"
          >
            {joining ? "Log in" : "Join with a class code"}
          </button>
        </p>
      )}

      {/* Demo hint shows only while developing (npm run dev), never on the live site */}
      {process.env.NODE_ENV === "development" && (
        <p className="text-center text-xs text-ink-soft">
          {joining
            ? `Demo: any email and password, class code ${demoCode || "from Students > Cohort codes"}.`
            : isStudent
              ? "Demo: any email and password will work."
              : "Demo: m.bell@example.com opens the mentor space. Any other email opens the staff dashboard."}
        </p>
      )}

      {message && (
        <p className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink-soft" role="status">
          {message}
        </p>
      )}
    </form>
  );
}

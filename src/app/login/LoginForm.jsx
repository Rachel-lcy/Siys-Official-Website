"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// DEMO: the class code the facilitator gives out. In the live version each cohort
// has its own code stored in the database.
const DEMO_CLASS_CODE = "DREAM27";

const inputClass = "w-full rounded-2xl border border-black/15 bg-white px-4 py-3 outline-none focus:border-ink";

export function LoginForm({ role }) {
  const [classCode, setClassCode] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const isStudent = role === "student";

  function submit(e) {
    e.preventDefault();
    if (isStudent) {
      const code = classCode.trim().toUpperCase();
      if (!code) {
        setError("Enter the class code from your SIYS facilitator.");
        return;
      }
      if (code !== DEMO_CLASS_CODE) {
        setError("That class code doesn't match. Check with your SIYS facilitator.");
        return;
      }
    }
    // DEMO: any email and password works. Replace with Supabase sign-in later.
    setError("");
    setMessage("Signing you in...");
    router.push(isStudent ? "/student" : "/dashboard");
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      <label className="block space-y-1.5 text-sm font-medium">
        <span>Email</span>
        <input type="email" required placeholder={isStudent ? "you@email.com" : "name@siys.ca"} className={inputClass} />
      </label>
      <label className="block space-y-1.5 text-sm font-medium">
        <span className="flex items-center justify-between">
          Password
          <span className="text-xs font-normal text-ink-soft">
            Forgot it? {isStudent ? "Ask your facilitator." : "Contact your admin."}
          </span>
        </span>
        <span className="relative block">
          <input type={showPassword ? "text" : "password"} required className={`${inputClass} pr-20`} />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-3 my-auto h-8 rounded-full px-3 text-xs font-bold text-purple-deep hover:bg-lilac"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </span>
      </label>

      {isStudent && (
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
            placeholder="Enter your class code"
            aria-describedby="class-code-help"
            aria-invalid={error ? "true" : undefined}
            className={`${inputClass} uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal`}
          />
          <span id="class-code-help" className="block text-xs font-normal text-ink-soft">
            Ask your SIYS facilitator for your class code.
          </span>
          {error && (
            <span className="block text-xs font-normal text-red-700" role="alert">
              {error}
            </span>
          )}
        </label>
      )}

      <button type="submit" className="w-full rounded-full bg-purple py-3 text-sm font-bold text-white hover:bg-purple-deep">
        {isStudent ? "Log in to my learning" : "Log in to dashboard"}
      </button>
      {/* Demo hint shows only while developing (npm run dev), never on the live site */}
      {process.env.NODE_ENV === "development" && (
        <p className="text-center text-xs text-ink-soft">
          {isStudent ? `Demo: any email and password, class code ${DEMO_CLASS_CODE}.` : "Demo: any email and password will work."}
        </p>
      )}
      {message && (
        <p className="rounded-2xl bg-white px-4 py-3 text-sm text-ink-soft" role="status">
          {message}
        </p>
      )}
    </form>
  );
}

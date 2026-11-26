import Link from "next/link";
import { Logo, Squiggle } from "@/components/Shared";
import { LoginForm } from "./LoginForm";


export function LoginScreen({ role }) {
  return (
    <main className="m-3 grid flex-1 gap-3 md:m-6 lg:grid-cols-2">
      <section className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-lilac p-8 md:p-12">
        <Logo />
        <Squiggle className="pointer-events-none absolute inset-x-0 bottom-10 h-56 w-full text-lilac-deep" />
        <h1 className="relative py-16 text-5xl md:text-7xl">
          <span className="headline block">{role === "staff" ? "Staff" : "Welcome"}</span>
          <span className="headline-italic block">{role === "staff" ? "dashboard" : "back"}</span>
        </h1>
        <p className="relative max-w-sm text-sm leading-relaxed">
          {role === "staff"
            ? "Review applications, manage events and support your cohorts."
            : "Pick up where you left off: your units, weekly tasks and mentor check-ins."}
        </p>
      </section>

      <section className="flex items-center justify-center rounded-[28px] bg-mist p-8 md:p-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="flex rounded-full bg-white p-1 text-sm font-medium">
            <Link
              href="/login"
              className={`flex-1 rounded-full py-2 text-center ${role === "student" ? "bg-ink text-white" : ""}`}
            >
              Student
            </Link>
            <Link
              href="/login/staff"
              className={`flex-1 rounded-full py-2 text-center ${role === "staff" ? "bg-ink text-white" : ""}`}
            >
              Staff
            </Link>
          </div>
          <LoginForm role={role} />
          <Link href="/" className="block text-center text-sm underline underline-offset-4">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}

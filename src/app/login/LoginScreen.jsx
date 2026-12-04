import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/Shared";
import { LoginForm } from "./LoginForm";
import youthClass from "@/assets/photos/youth-class.webp";
import communityGroup from "@/assets/photos/community-group.webp";

const content = {
  student: {
    bold: "Welcome",
    italic: "back",
    intro: "Pick up where you left off: your units, weekly tasks and mentor check-ins.",
    tags: ["My units", "Weekly tasks", "Mentor check-ins"],
    photo: youthClass,
    position: "object-[45%_center]",
  },
  staff: {
    bold: "Team",
    italic: "space",
    intro: "For the SIYS team and mentors. You'll land in the space that matches your account.",
    tags: ["Staff dashboard", "Mentor space", "Community"],
    photo: communityGroup,
    position: "object-[50%_center]",
  },
};

export function LoginScreen({ role }) {
  const c = content[role];
  return (
    <main className="m-3 grid gap-3 md:m-6 lg:mx-auto lg:my-auto lg:w-[calc(100%-3rem)] lg:max-w-7xl lg:auto-rows-[minmax(800px,auto)] lg:grid-cols-2">
      {/* Left: photo panel */}
      <section className="relative isolate order-last flex min-h-[420px] flex-col lg:order-none justify-end overflow-hidden rounded-[28px] bg-ink p-8 text-white md:p-12">
        <Image
          src={c.photo}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`-z-20 object-cover ${c.position}`}
        />
        {/* Dark wash so the white text stays readable over the photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(35_18_18/0.25)_0%,rgb(35_18_18/0.55)_45%,rgb(35_18_18/0.92)_100%)]"
        />
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl">
            <span className="headline block">{c.bold}</span>
            <span className="headline-italic block text-spark">{c.italic}</span>
          </h1>
          <p className="max-w-md leading-relaxed text-white/90">{c.intro}</p>
          <ul className="flex flex-wrap gap-2">
            {c.tags.map((t) => (
              <li
                key={t}
                className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-wide backdrop-blur-md"
              >
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-spark" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Right: form card */}
      <section className="flex flex-col rounded-[28px] bg-white p-8 md:p-12">
        <div className="flex items-center justify-between gap-4">
          <Logo variant="full" />
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-ink/60 hover:text-ink">
            <span aria-hidden="true">←</span> Back to home
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-10">
          <div>
            <h2 className="text-2xl font-bold">{{ student: "Student login", staff: "Staff and mentor login" }[role]}</h2>
            <p className="mt-1 text-sm text-ink-soft">
              {
                {
                  student: "Use the email you applied with.",
                  staff: "For the SIYS team, facilitators and approved mentors.",
                }[role]
              }
            </p>
          </div>
          <div className="flex rounded-full bg-mist p-1 text-sm font-medium" role="tablist" aria-label="Login type">
            {[
              { r: "student", href: "/login", label: "Student" },
              { r: "staff", href: "/login/staff", label: "Staff" },
            ].map((t) => (
              <Link
                key={t.r}
                href={t.href}
                role="tab"
                aria-selected={role === t.r}
                className={`flex-1 rounded-full py-2 text-center ${role === t.r ? "bg-purple text-white" : "hover:text-purple-deep"}`}
              >
                {t.label}
              </Link>
            ))}
          </div>
          <LoginForm role={role} />
          {role === "student" && (
            <p className="border-t border-black/10 pt-6 text-center text-sm text-ink-soft">
              Not a student yet?{" "}
              <Link href="/apply" className="font-bold text-purple-deep underline underline-offset-4">
                Apply now
              </Link>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

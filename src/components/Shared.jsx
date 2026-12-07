import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { IconHeart } from "./Icons";
import logoFull from "@/assets/brand/siys-logo-full.png";
import logoIcon from "@/assets/brand/siys-icon.png";
import logoIconLight from "@/assets/brand/siys-icon-light.png";

// Brand logo.
// variant="full": diamond + SIYS + "Struggle Is Your Success" (website header)
// default: diamond + SIYS (login, dashboard, student area)
export function Logo({ variant = "compact" }) {
  if (variant === "full") {
    return (
      <Link href="/" aria-label="Struggle Is Your Success, home" className="block shrink-0">
        <Image src={logoFull} alt="SIYS, Struggle Is Your Success" priority className="h-12 w-auto md:h-16" />
      </Link>
    );
  }
  return (
    <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
      <Image src={logoIcon} alt="" className="h-7 w-auto" />
      <span>SIYS</span>
    </Link>
  );
}

export const NAV_LINKS = [
  // Programs opens the full Dream It · Plan It · Build It page. `section` lets the
  // home page sticky bar still highlight it while the #program section is on screen.
  {
    href: "/programs/dream-plan-build",
    label: "Programs",
    section: "program",
    children: [
      { href: "/programs/dream-plan-build", label: "Dream It · Plan It · Build It", note: "Flagship · 5 weeks · ages 14 to 25" },
      { href: "/programs/financial-ai-literacy", label: "Financial & AI Literacy Edition", note: "Money skills and smart, safe AI" },
      { href: "/programs/myyac", label: "MYYAC mentoring", note: "For youth and young adults from care" },
    ],
  },
  { href: "/#stories", label: "Stories" },
  {
    href: "/about",
    label: "About us",
    section: "why",
    // Dropdown on desktop, indented list in the phone menu
    children: [
      { href: "/about#story", label: "Our story", note: "From the basketball court to a movement" },
      { href: "/about#culture", label: "Our culture", note: "5 core values and community care" },
      { href: "/about#team", label: "Team and board", note: "The people behind SIYS" },
      { href: "/about#reports", label: "Reports and financials", note: "Impact and financial statements" },
    ],
  },
  { href: "/#get-involved", label: "Get involved" },
];

// current: label of the page you're on (e.g. "Programs"), so its link is highlighted
export function Nav({ divider = true, current }) {
  const links = NAV_LINKS;
  return (
    <header
      className={`relative flex items-center justify-between gap-6 px-6 py-5 md:px-10 md:py-6 ${
        divider ? "after:absolute after:inset-x-6 after:bottom-0 after:h-px after:bg-ink/10 md:after:inset-x-10" : ""
      }`}
    >
      <Logo variant="full" />
      <nav aria-label="Main" className="hidden gap-10 text-sm md:flex">
        {links.map((l) => {
          const linkClass =
            current === l.label ? "font-bold text-purple-deep underline decoration-2 underline-offset-8" : "hover:text-cyan-deep";
          if (!l.children) {
            return (
              <Link key={l.label} href={l.href} aria-current={current === l.label ? "page" : undefined} className={linkClass}>
                {l.label}
              </Link>
            );
          }
          // Opens on hover and on keyboard focus, no JavaScript needed
          return (
            <div key={l.label} className="group relative">
              <Link href={l.href} aria-current={current === l.label ? "page" : undefined} className={`inline-flex items-center gap-1 ${linkClass}`}>
                {l.label}
                <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180">
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-4 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="rounded-[20px] bg-white p-2 shadow-[0_24px_50px_-20px_rgba(35,18,18,0.45)] ring-1 ring-black/5">
                  {l.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block rounded-2xl px-4 py-3 hover:bg-lilac">
                        <span className="block font-bold">{c.label}</span>
                        <span className="block text-xs text-ink-soft">{c.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>
      <div className="flex items-center gap-2">
        {/* Every program is free for youth, so Donate always has a place in the header */}
        <Link
          href="/donate"
          aria-current={current === "Donate" ? "page" : undefined}
          className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-[#c2185b] hover:bg-[#fde7f0] lg:inline-flex"
        >
          <IconHeart width="16" height="16" className="fill-current" />
          Donate
        </Link>
        {/* One login for everyone: the page has Student and Staff tabs, and mentors use Staff */}
        <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm font-medium hover:bg-black/5 sm:block">
          Log in
        </Link>
        <Link
          href="/apply"
          className="whitespace-nowrap rounded-full bg-purple px-4 py-2 text-sm font-bold text-white hover:bg-purple-deep max-[389px]:hidden sm:px-5"
        >
          Apply free
        </Link>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}

export function Squiggle({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 260"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 210 C 140 230, 260 190, 380 120 S 520 -10, 560 70 S 470 230, 600 220 S 790 140, 900 150"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionTitle({ bold, italic, size = "lg" }) {
  return (
    <h2 className={size === "sm" ? "text-4xl md:text-5xl" : "text-4xl md:text-6xl"}>
      <span className="headline block">{bold}</span>
      <span className="headline-italic block">{italic}</span>
    </h2>
  );
}

export function Footer() {
  return (
    <footer className="mx-3 mb-3 rounded-[28px] bg-ink px-6 py-12 text-white/80 md:mx-6 md:px-12">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-white">
            <Image src={logoIconLight} alt="" className="h-11 w-auto" />
            <span className="text-2xl font-bold">Struggle Is Your Success</span>
          </div>
          <p className="max-w-md text-sm leading-relaxed">
            We acknowledge the traditional territories of the Treaty 7 Nations: the Siksika, Piikani, Kainai,
            Tsuut&#39;ina, and the Îyârhe Nakoda (Bearspaw, Chiniki, and Goodstoney). We also recognize the Métis
            Nation of Alberta, Region 3.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-white">Explore</p>
          <Link href="/programs/dream-plan-build" className="block hover:text-white">Programs</Link>
          <Link href="/#stories" className="block hover:text-white">Stories</Link>
          <Link href="/about" className="block hover:text-white">About us</Link>
          <Link href="/apply" className="block hover:text-white">Apply</Link>
          <Link href="/volunteer" className="block hover:text-white">Volunteer</Link>
          <Link href="/donate" className="block hover:text-white">Donate</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-white">Accounts</p>
          <Link href="/login" className="block hover:text-white">Student login</Link>
          <Link href="/login/staff" className="block hover:text-white">Staff and mentor login</Link>
          <p className="pt-4 text-white/50">Calgary, Alberta</p>
        </div>
      </div>
      <p className="mt-12 border-t border-white/15 pt-6 text-xs text-white/50">
        © 2026 Struggle Is Your Success.
      </p>
    </footer>
  );
}

// A short handwritten note with a curved arrow. Decorative, so screen readers skip it.
// flip: arrow curls to the left instead of the right.
export function HandNote({ children, className = "", color = "text-purple-deep", flip = false }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none font-hand ${color} ${className}`}>
      <span className="block text-2xl leading-none md:text-[1.7rem]">{children}</span>
      <svg
        viewBox="0 0 60 44"
        width="60"
        height="44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`mt-1 ${flip ? "-scale-x-100" : "ml-8"}`}
      >
        <path d="M6 4c4 16 18 28 44 32" />
        <path d="M41 28l9 8-11 3" />
      </svg>
    </div>
  );
}

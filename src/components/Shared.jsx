import Link from "next/link";
import { MobileMenu } from "./MobileMenu";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
      <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="12,19 22,8 42,8 52,19 32,57" fill="none" stroke="#231212" strokeWidth="5" strokeLinejoin="round" />
        <polyline points="12,19 52,19" stroke="#231212" strokeWidth="5" />
        <polyline points="28,19 32,8 36,19 32,57" fill="none" stroke="#29d3fc" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span>SIYS</span>
    </Link>
  );
}

export function Nav() {
  const links = [
    { href: "/#program", label: "Programs" },
    { href: "/#stories", label: "Stories" },
    { href: "/#why", label: "About us" },
    { href: "/#get-involved", label: "Get involved" },
  ];
  return (
    <header className="relative flex items-center justify-between gap-6 px-6 py-5 md:px-10">
      <Logo />
      <nav aria-label="Main" className="hidden gap-10 text-sm md:flex">
        {links.map((l) => (
          <Link key={l.label} href={l.href} className="hover:text-cyan-deep">
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-full border border-ink px-5 py-2 text-sm font-medium hover:bg-ink hover:text-white max-[359px]:hidden"
        >
          Student login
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
          <div className="text-white">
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
          <Link href="/#program" className="block hover:text-white">Programs</Link>
          <Link href="/#stories" className="block hover:text-white">Stories</Link>
          <Link href="/apply" className="block hover:text-white">Apply</Link>
          <Link href="/volunteer" className="block hover:text-white">Volunteer</Link>
          <Link href="/#get-involved" className="block hover:text-white">Donate</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-white">Accounts</p>
          <Link href="/login" className="block hover:text-white">Student login</Link>
          <Link href="/login/staff" className="block hover:text-white">Staff login</Link>
          <p className="pt-4 text-white/50">Calgary, Alberta</p>
        </div>
      </div>
      <p className="mt-12 border-t border-white/15 pt-6 text-xs text-white/50">
        © 2026 Struggle Is Your Success. Design preview, content to be confirmed.
      </p>
    </footer>
  );
}
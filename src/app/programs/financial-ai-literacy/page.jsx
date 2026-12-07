import Image from "next/image";
import Link from "next/link";
import { Footer, Nav } from "@/components/Shared";
import { IconArrow } from "@/components/Icons";
import youthWorkshop from "@/assets/photos/youth-workshop.webp";

export const metadata = {
  title: "DPB Financial & AI Literacy Edition | SIYS",
  description:
    "A 5-week SIYS program for youth ages 14 to 25: budgeting, saving and credit, plus how to use AI tools safely and responsibly.",
};

// ---- Content (edit text here) ----
// Source: siys.ca/dpb-financial-ai-literacy.
// CONFIRM WITH SIYS before launch: cost, schedule, location and partners (not stated on the current site).

const quickFacts = [
  { label: "Duration", value: "5 weeks" },
  { label: "Who", value: "Youth ages 14 to 25" },
  { label: "Format", value: "Hands-on activities, mentorship and real-world learning" },
];

const tracks = [
  {
    tag: "Money",
    title: "Financial literacy",
    tone: "bg-lime",
    items: ["Budgeting and saving", "Managing money day to day", "Credit and debt", "Wealth-building basics", "Entrepreneurship and ways to earn"],
  },
  {
    tag: "AI",
    title: "AI literacy",
    tone: "bg-sky",
    items: ["Using AI tools in practical, effective ways", "Protecting your privacy", "Spotting misinformation and bias", "Staying safe online"],
  },
  {
    tag: "You",
    title: "Personal growth",
    tone: "bg-lilac",
    items: ["Critical thinking", "Problem-solving and decision-making", "Goal setting", "Mentorship"],
  },
];

const outcomes = [
  { title: "A personal budget", text: "Built around your real income and goals." },
  { title: "Financial goals", text: "Short and long-term goals you can track." },
  { title: "Responsible AI skills", text: "You know when and how to use AI, and when not to." },
  { title: "A personal action plan", text: "Your next steps, written down and ready to go." },
];

// How SIYS measures whether the program worked (shown for partners and funders)
const measures = [
  "Attendance and completion",
  "Pre- and post-program check-ins",
  "Confidence with money",
  "Completed budgets and goals",
  "AI skills shown in class",
  "Participant feedback",
];

// ---- Page ----

export default function FinancialAiPage() {
  return (
    <>
      <Nav current="Programs" />

      <main>
        {/* HERO */}
        <section className="mx-3 mt-3 overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-white md:mx-6 md:px-12 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/programs/dream-plan-build" className="hover:text-white">Programs</Link>
            <span aria-hidden="true"> / </span>
            <span>Financial &amp; AI Literacy</span>
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div className="space-y-7">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-spark">
                Dream It · Plan It · Build It edition
              </p>
              <h1 className="text-5xl md:text-7xl">
                <span className="headline block">Money smart.</span>
                <span className="headline-italic block text-spark">AI ready.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-white/80">
                A 5-week program that gives you real money skills and teaches you to use AI tools safely, so you can make
                better decisions and build the future you want.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/apply?program=financial-ai" className="inline-flex items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-bold text-ink hover:bg-white">
                  Apply now <IconArrow />
                </Link>
                <a href="#learn" className="rounded-full border border-white/30 px-6 py-3.5 font-medium hover:bg-white/10">
                  What you&rsquo;ll learn ↓
                </a>
              </div>
            </div>
            <div className="rounded-[24px] bg-white p-6 text-ink md:p-8">
              <h2 className="text-xs font-bold uppercase tracking-wider text-purple-deep">Program quick facts</h2>
              <dl className="mt-4 divide-y divide-ink/10">
                {quickFacts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                    <dt className="text-sm text-ink-soft">{f.label}</dt>
                    <dd className="font-bold">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 rounded-2xl bg-lilac px-4 py-3 text-sm">
                Built for BIPOC, newcomer and underserved youth. Dates and location are shared when you apply.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT YOU'LL LEARN */}
        <section id="learn" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <h2 className="text-4xl md:text-5xl">
            <span className="headline block">Three skills</span>
            <span className="headline-italic block">for real life</span>
          </h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {tracks.map((t) => (
              <li key={t.title} className={`rounded-[24px] p-6 md:p-7 ${t.tone}`}>
                <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wider">{t.tag}</span>
                <h3 className="headline mt-6 text-3xl">{t.title}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span aria-hidden="true">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* OUTCOMES */}
        <section className="mx-3 mt-3 grid overflow-hidden rounded-[28px] bg-paper md:mx-6 lg:grid-cols-2">
          <div className="relative min-h-72">
            <Image src={youthWorkshop} alt="Youth working together at a SIYS workshop" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-6 py-12 md:px-12 md:py-16">
            <h2 className="text-4xl md:text-5xl">
              <span className="headline block">What you</span>
              <span className="headline-italic block">walk away with</span>
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {outcomes.map((o, i) => (
                <li key={o.title} className="rounded-[20px] bg-white p-5">
                  <span className="text-sm font-black text-purple">0{i + 1}</span>
                  <p className="mt-2 font-bold">{o.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{o.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Graduates also leave more confident with money and better connected to mentors and community.
            </p>
          </div>
        </section>

        {/* IMPACT, FOR FUNDERS */}
        <section className="mx-3 mt-3 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">For partners and funders</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">How we measure impact</h2>
              <p className="mt-3 text-ink-soft">Every cohort is tracked from first session to final action plan.</p>
              <Link href="/#get-involved" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-purple-deep hover:underline">
                Fund a cohort <IconArrow />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
              {measures.map((m) => (
                <li key={m} className="rounded-2xl border border-ink/10 p-4 text-sm font-bold">{m}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-3 my-3 rounded-[28px] bg-purple px-6 py-16 text-center text-white md:mx-6">
          <h2 className="text-4xl md:text-6xl">
            <span className="headline block">Take control of</span>
            <span className="headline-italic block text-spark">your future.</span>
          </h2>
          <p className="mt-4 text-white/85">5 weeks · Ages 14 to 25</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/apply?program=financial-ai" className="inline-flex items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-bold text-ink hover:bg-white">
              Apply now <IconArrow />
            </Link>
            <Link href="/programs/dream-plan-build" className="rounded-full border border-white/40 px-7 py-3.5 font-bold hover:bg-white/10">
              See the flagship program
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

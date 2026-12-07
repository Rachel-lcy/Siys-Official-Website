import Image from "next/image";
import Link from "next/link";
import { Footer, Nav } from "@/components/Shared";
import { StickyNav } from "@/components/StickyNav";
import { IconArrow } from "@/components/Icons";
import { units } from "@/lib/units";
import { NEXT_COHORT, cohortStartLabel } from "@/lib/program";
import dreamImage from "@/assets/program/dream.webp";
import buildImage from "@/assets/program/build.webp";
import sessionImage from "@/assets/program/dpb-session.webp";
import week1 from "@/assets/program/weeks/week-1.webp";
import week2 from "@/assets/program/weeks/week-2.webp";
import week3 from "@/assets/program/weeks/week-3.webp";
import week4 from "@/assets/program/weeks/week-4.webp";
import week5 from "@/assets/program/weeks/week-5.webp";
import mentorSession from "@/assets/photos/mentor-session.webp";

export const metadata = {
  title: "Dream It · Plan It · Build It | SIYS",
  description:
    "SIYS's free flagship entrepreneurship program for youth ages 14 to 25 in Alberta. Five weeks, a 1-on-1 mentor, and a real pitch at graduation.",
};

// ---- Content (edit text here) ----
// Sources: siys.ca/programs and the SIYS program brief. CONFIRM WITH SIYS before launch.

const quickFacts = [
  { label: "Duration", value: "5 weekly sessions or a 5-day intensive" },
  { label: "Who", value: "Youth ages 14 to 25 in Alberta" },
  { label: "Cost", value: "100% free, fully sponsored" },
  { label: "Format", value: "In-person workshops + 1-on-1 mentorship" },
];

const audience = [
  { title: "Ages 14 to 25", text: "Youth living in Alberta, in school, working, or figuring out what's next.", tone: "bg-lilac" },
  { title: "Built for BIPOC youth", text: "Designed especially for BIPOC, newcomer and marginalized youth, and open to everyone.", tone: "bg-sky" },
  { title: "No idea needed yet", text: "You don't need a business plan or any experience. Week 1 starts with you, not your idea.", tone: "bg-peach" },
];

// Stage colour, used for the tag and the "You leave with" box
const stageTone = { "Dream it": "bg-lilac", "Plan it": "bg-sky", "Build it": "bg-peach" };

// One real SIYS photo per week (shown behind each card)
const weekPhotos = {
  1: { src: week1, alt: "A mentor talking with youth around a table", position: "object-center" },
  2: { src: week2, alt: "Founder Moose Abdel high-fiving a participant", position: "object-[center_30%]" },
  3: { src: week3, alt: "Youth working on laptops during a SIYS session", position: "object-center" },
  4: { src: week4, alt: "A SIYS cohort smiling together", position: "object-[center_40%]" },
  5: { src: week5, alt: "Graduates holding certificates at the ceremony", position: "object-center" },
};

const formats = [
  {
    name: "5-week program",
    tag: "Weekly",
    rhythm: "One session a week for five weeks",
    good: "Fits around school or work, with time between sessions to try things and meet your mentor.",
  },
  {
    name: "5-day intensive",
    tag: "Intensive",
    rhythm: "Five days in a row, one-hour classes",
    good: "Great for school breaks and partner cohorts. Same curriculum, same graduation.",
  },
];

const skills = [
  { title: "Creative thinking", text: "Spot problems and come up with ideas to solve them." },
  { title: "Money basics", text: "Budgeting, pricing and a one-page plan you can explain." },
  { title: "Confidence", text: "Speak up, pitch in public and bounce back from setbacks." },
  { title: "Your network", text: "Mentors, peers and community contacts who open doors." },
  { title: "Leadership", text: "Lead projects that make a difference where you live." },
];

const stats = [
  { value: "650+", label: "Youth reached" },
  { value: "450+", label: "Graduates and alumni" },
  { value: "45+", label: "Community partners" },
  { value: "98%", label: "Positive mindset change" },
];

const partners = [
  {
    name: "PMAST",
    full: "Peer Mediation and Skills Training",
    text: "Conflict management and communication training, so youth can speak up with confidence.",
    href: "https://pmast.org",
  },
  {
    name: "Momentum",
    full: "Financial literacy partner",
    text: "Save, Plan, Build courses on money skills, plus the Women's Centre Cohort.",
    href: "https://momentum.org",
  },
];

const faqs = [
  {
    q: "Does it really cost nothing?",
    a: "Yes. The program is 100% free for every participant. It is fully sponsored by our partners and donors.",
  },
  {
    q: "Do I need a business idea before I apply?",
    a: "No. Many youth start with no idea at all. The first two weeks help you find your strengths and a real problem worth solving.",
  },
  {
    q: "I'm under 18. Can I join?",
    a: "Yes, if you are 14 or older. When you apply we ask for a parent or guardian contact so we can keep them in the loop.",
  },
  {
    q: "Which format will I be in?",
    a: "It depends on the cohort. Each cohort runs either weekly or as a 5-day intensive, and we confirm the schedule with you after you apply.",
  },
  {
    q: "What happens after graduation?",
    a: "You join the SIYS alumni network. Alumni can keep in touch with mentors, share resources and help the next cohort.",
  },
];

// Links for the slim bar that appears on scroll
const PAGE_LINKS = [
  { href: "#journey", label: "The 5 weeks" },
  { href: "#formats", label: "Formats" },
  { href: "#mentors", label: "Mentors" },
  { href: "#faq", label: "FAQ" },
];

// ---- Page ----

export default function DreamPlanBuildPage() {
  return (
    <>
      <Nav current="Programs" />
      <StickyNav links={PAGE_LINKS} />

      <main>
        {/* 01 HERO + QUICK FACTS */}
        <section className="relative mx-3 mt-3 overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-white md:mx-6 md:px-12 md:py-20">
          {/* Background photo: a real "Save, Plan, Build" session. Dark gradient keeps the text readable. */}
          <Image src={sessionImage} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover object-[center_35%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:to-ink/40" />
          <div className="relative">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>Programs</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div className="space-y-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-spark">
                ★ Signature flagship program
              </p>
              <h1 className="text-5xl md:text-7xl">
                <span className="headline block">Dream it. Plan it.</span>
                <span className="headline-italic block text-spark">build it.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-white/80">
                A free, hands-on entrepreneurship program for youth in Alberta. In five weeks you go from
                &ldquo;I have no idea&rdquo; to pitching your own idea on stage, with a mentor beside you the whole way.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/apply" className="inline-flex items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-bold text-ink transition-colors hover:bg-white">
                  Apply free <IconArrow />
                </Link>
                <a href="#journey" className="rounded-full border border-white/30 px-6 py-3.5 font-medium hover:bg-white/10">
                  See the 5 weeks ↓
                </a>
              </div>
              <p className="text-sm text-white/60">
                Next: {NEXT_COHORT.name} starts {cohortStartLabel()} · No experience needed
              </p>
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
                Ends with the <strong>Entrepreneurial Graduation Ceremony</strong>, where you present to judges, family and community.
              </p>
            </div>
          </div>
          </div>
        </section>

        {/* 02 WHO IT'S FOR */}
        <section className="mx-3 mt-3 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Who it&rsquo;s</span>
                <span className="headline-italic block">for</span>
              </h2>
              <p className="mt-4 text-ink-soft">From a Black-led nonprofit that believes your struggles are your starting point.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {audience.map((a) => (
                <li key={a.title} className={`rounded-[24px] p-6 ${a.tone}`}>
                  <h3 className="headline text-2xl">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 THE 5-WEEK JOURNEY */}
        <section id="journey" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl">
              <span className="headline block">Your 5-week</span>
              <span className="headline-italic block">journey</span>
            </h2>
            <p className="max-w-sm text-ink-soft">Each week ends with something real you can keep. Here&rsquo;s what you walk away with.</p>
          </div>

          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {units.map((u) => {
              const photo = weekPhotos[u.week];
              return (
                <li key={u.id} className={`group flex flex-col overflow-hidden rounded-[24px] ${stageTone[u.stage]}`}>
                  {/* Photo on top, bright and un-darkened */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                    {photo && (
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                        className={`object-cover transition-transform duration-500 group-hover:scale-105 ${photo.position}`}
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                      Week {u.week}
                    </span>
                  </div>

                  {/* Stage colour block with the text */}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="self-start rounded-full bg-white/70 px-2.5 py-1 text-xs font-bold uppercase tracking-wider">{u.stage}</span>
                    <h3 className="headline mt-4 text-2xl">{u.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{u.summary}</p>
                    <p className="mt-5 rounded-2xl bg-white px-3 py-2.5 text-sm">
                      <span className="block text-xs text-ink-soft">You leave with</span>
                      <span className="font-bold">{u.outcome}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 04 FORMATS + SKILLS */}
        <section id="formats" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-paper px-6 py-14 md:mx-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Two ways</span>
                <span className="headline-italic block">to take it</span>
              </h2>
              <div className="mt-8 grid gap-3">
                {formats.map((f) => (
                  <article key={f.name} className="rounded-[24px] bg-white p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="headline text-2xl">{f.name}</h3>
                      <span className="rounded-full bg-lilac px-3 py-1 text-xs font-bold text-purple-deep">{f.tag}</span>
                    </div>
                    <p className="mt-2 font-bold">{f.rhythm}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{f.good}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-soft">Same curriculum and same graduation either way. We confirm your schedule after you apply.</p>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Skills you&rsquo;ll</span>
                <span className="headline-italic block">build</span>
              </h2>
              <ul className="mt-8 divide-y divide-ink/10 rounded-[24px] bg-white px-6">
                {skills.map((s, i) => (
                  <li key={s.title} className="flex gap-4 py-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-xs font-black text-white">{i + 1}</span>
                    <div>
                      <h3 className="font-bold">{s.title}</h3>
                      <p className="text-sm text-ink-soft">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 05 MENTORS */}
        <section id="mentors" className="mx-3 mt-3 scroll-mt-24 grid overflow-hidden rounded-[28px] bg-lilac md:mx-6 lg:grid-cols-2">
          <div className="relative min-h-72">
            <Image
              src={mentorSession}
              alt="A SIYS mentor working one-on-one with a young participant"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 px-6 py-12 md:px-12 md:py-16">
            <h2 className="text-4xl md:text-5xl">
              <span className="headline block">A mentor</span>
              <span className="headline-italic block">in your corner</span>
            </h2>
            <p className="leading-relaxed text-ink-soft">
              Every participant is matched with a mentor for 1-on-1 check-ins. Our mentors come from business,
              corrections and community service, and many have walked a road like yours.
            </p>
            <ul className="space-y-2 text-sm">
              <li>✓ Weekly check-ins on your progress and ideas</li>
              <li>✓ Honest feedback before your pitch</li>
              <li>✓ Introductions to people who can help next</li>
            </ul>
            <Link href="/volunteer" className="inline-flex items-center gap-2 text-sm font-bold text-purple-deep hover:underline">
              Want to mentor? Volunteer with us <IconArrow />
            </Link>
          </div>
        </section>

        {/* 06 GRADUATION + IMPACT */}
        <section className="mx-3 mt-3 rounded-[28px] bg-ink px-6 py-14 text-white md:mx-6 md:px-12 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <Image
                src={buildImage}
                alt="A young woman pitching her venture at a SIYS graduation showcase"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[70%_center]"
              />
            </div>
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-spark">Week 5</p>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Graduate on</span>
                <span className="headline-italic block text-spark">stage</span>
              </h2>
              <p className="leading-relaxed text-white/75">
                At the Entrepreneurial Graduation Ceremony you present your journey and your idea to community judges,
                family and guests. Then you join the SIYS alumni network.
              </p>
              <dl className="grid grid-cols-2 gap-3 pt-2">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/10 p-4">
                    <dt className="text-xs text-white/60">{s.label}</dt>
                    <dd className="text-3xl font-black tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 07 PARTNERS */}
        <section className="mx-3 mt-3 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12">
          <h2 className="text-3xl md:text-4xl">
            <span className="headline">Delivered with </span>
            <span className="headline-italic">our partners</span>
          </h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {partners.map((p) => (
              <li key={p.name} className="flex flex-col gap-2 rounded-[24px] border border-ink/10 p-6">
                <p className="text-2xl font-black">{p.name}</p>
                <p className="text-sm font-medium text-purple-deep">{p.full}</p>
                <p className="flex-1 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:underline">
                  Visit {p.name} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* 08 FAQ */}
        <section id="faq" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-4xl md:text-5xl">
              <span className="headline block">Questions,</span>
              <span className="headline-italic block">answered</span>
            </h2>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                    {f.q}
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lilac text-purple-deep transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 09 FINAL CTA */}
        <section className="relative mx-3 my-3 overflow-hidden rounded-[28px] bg-purple px-6 py-16 text-center text-white md:mx-6">
          <Image src={dreamImage} alt="" fill sizes="100vw" className="object-cover opacity-15" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="text-4xl md:text-6xl">
              <span className="headline block">Your idea starts</span>
              <span className="headline-italic block text-spark">here.</span>
            </h2>
            <p className="text-white/85">Free · Ages 14 to 25 · {NEXT_COHORT.name} starts {cohortStartLabel()}</p>
            <Link href="/apply" className="inline-flex items-center gap-2 rounded-full bg-spark px-8 py-4 font-bold text-ink hover:bg-white">
              Apply free <IconArrow />
            </Link>
            <p className="text-sm text-white/80">
              Not a youth?{" "}
              <Link href="/volunteer" className="font-bold underline underline-offset-4">Mentor or volunteer</Link>
              {" "}or{" "}
              <Link href="/#get-involved" className="font-bold underline underline-offset-4">become a partner</Link>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

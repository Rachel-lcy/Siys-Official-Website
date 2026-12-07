import Image from "next/image";
import Link from "next/link";
import { Footer, Nav, HandNote } from "@/components/Shared";
import { IconArrow } from "@/components/Icons";
import { GiveWidget, ZEFFY_URL } from "./GiveWidget";
import groupPhoto from "@/assets/photos/youth-group.webp";
import buildImage from "@/assets/program/build.webp";
import highFive from "@/assets/photos/mentor-high-five.webp";

export const metadata = {
  title: "Donate | SIYS",
  description:
    "Every SIYS program is free for youth ages 14 to 25. Your gift pays for the materials, food, facilitation and graduation that make it possible.",
};

// ---- Content (edit text here) ----
// Sources: siys.ca/donate-page, siys.ca/membership, siys.ca/our-culture.
// CONFIRM WITH SIYS before launch: Zeffy link, sponsorship benefits, and whether tax receipts are issued
// (not stated on the current site, so this page does not promise them).

const REPORT_PDF = "https://www.siys.ca/_files/ugd/7f53af_23b656fb8a8442f09794f4ad2157d27b.pdf";
const MEMBERSHIP_URL = "https://www.siys.ca/membership";
const CONTACT_EMAIL = "info@siys.ca";

// The problem, in three beats
const why = [
  { n: "01", title: "Cost keeps youth out", text: "For many young people, a program fee, a bus ride or a missed shift is enough to say no." },
  { n: "02", title: "So we made it free", text: "Every SIYS program is 100% free for youth. No fees, no catch, no one turned away." },
  { n: "03", title: "Free isn't free to run", text: "Someone pays for the materials, the food and the facilitators. That's where you come in." },
];

const stats = [
  { value: "650+", label: "Youth reached" },
  { value: "450+", label: "Graduates and alumni" },
  { value: "98%", label: "Positive mindset change" },
];

// What donations fund (from siys.ca/donate-page)
const uses = [
  { title: "5-week programs", text: "Running every cohort of Dream It · Plan It · Build It.", tone: "bg-lilac" },
  { title: "Skill building", text: "Entrepreneurial training youth carry for life.", tone: "bg-sky" },
  { title: "Materials and supplies", text: "Everything youth use to build in class.", tone: "bg-peach" },
  { title: "Food", text: "No one should learn on an empty stomach.", tone: "bg-lime" },
  { title: "Facilitation", text: "Skilled facilitators who lead every session.", tone: "bg-lilac" },
  { title: "Graduation ceremony", text: "The night youth pitch on stage to their community.", tone: "bg-sky" },
];

const tiers = [
  {
    name: "Give any amount",
    range: "$5 to $1,000",
    text: "One gift toward program materials, supplies and food for youth.",
    cta: "Donate now",
    href: ZEFFY_URL,
    tone: "bg-white",
  },
  {
    name: "Sprout sponsorship",
    range: "$1,000 to $5,000",
    text: "Sponsor youth through a SIYS program. Sponsors are recognized on our website and in print.",
    cta: "Become a Sprout sponsor",
    href: ZEFFY_URL,
    tone: "bg-lime",
  },
  {
    name: "Tree sponsorship",
    range: "$7,500 to $12,000",
    text: "Our largest package to sponsor youth. Sponsors are recognized on our website and in print.",
    cta: "Become a Tree sponsor",
    href: ZEFFY_URL,
    tone: "bg-spark",
    featured: true,
  },
];

const otherWays = [
  {
    title: "Become a member",
    price: "$10 a year",
    text: "Vote at our Annual General Meeting and get updates on programs and events.",
    cta: "Join as a member",
    href: MEMBERSHIP_URL,
  },
  {
    title: "Donate items",
    price: "In kind",
    text: "Furniture, clothing, technology and educational materials help youth and families directly.",
    cta: "Email us what you have",
    href: `mailto:${CONTACT_EMAIL}?subject=Item%20donation`,
  },
  {
    title: "Give your time",
    price: "Volunteer",
    text: "Mentor a youth, help at workshops or join a pitch panel.",
    cta: "See volunteer roles",
    href: "/volunteer",
  },
];

// Real words from the SIYS reviews (names left out for privacy, as on the original site)
const voices = [
  {
    text: "SIYS definitely gave me the footing and confidence to actually feel like I could start my own business. I knew I wanted to explore it but wasn't sure how or where to start…",
    who: "Program graduate",
    tone: "bg-lilac",
    tape: "bg-spark/80",
    tilt: "-rotate-1",
  },
  {
    text: "…After an hour of working closely with the founder, she was able to identify what she truly enjoys in life and the major she wants to pursue.",
    who: "Parent of a high school student",
    tone: "bg-peach",
    tape: "bg-sky",
    tilt: "rotate-1",
  },
  {
    text: "PMAST taught me conversational skills and how to speak in front of people. As a shy, introverted person, that was a huge help.",
    who: "Program graduate",
    tone: "bg-sky",
    tape: "bg-lilac-deep/80",
    tilt: "-rotate-2",
  },
];

// What happens after someone gives (kept to what SIYS actually does)
const afterSteps = [
  { title: "Your gift joins the next cohort", text: "It goes to the program youth are about to start." },
  { title: "Youth get what they need", text: "Materials, food and a facilitator in the room every session." },
  { title: "They pitch on stage", text: "Five weeks later, they present their idea to their community." },
];

const faqs = [
  {
    q: "Where does my money go?",
    a: "Straight into programs: running each 5-week cohort, materials and supplies, food, facilitation and the graduation ceremony.",
  },
  {
    q: "Is donating online safe?",
    a: "Yes. Donations are processed on Zeffy, a secure donation platform. SIYS never sees your card details.",
  },
  {
    q: "Can my company sponsor a cohort?",
    a: "Yes. Sprout and Tree sponsorships are made for businesses, and sponsors are recognized on our website and in print. Email us to talk it through first.",
  },
  {
    q: "Will I get a tax receipt?",
    a: `Please email ${CONTACT_EMAIL} and we'll let you know what we can provide for your gift.`,
  },
];

// ---- Page ----

export default function DonatePage() {
  return (
    <>
      <Nav current="Donate" />

      <main>
        {/* 01 HERO + GIVE WIDGET */}
        <section className="relative mx-3 mt-3 overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-white md:mx-6 md:px-12 md:py-20">
          <Image src={groupPhoto} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover opacity-25" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-7">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-spark">
                Invest in tomorrow&rsquo;s leaders
              </p>
              <h1 className="text-5xl md:text-7xl">
                <span className="headline block">Help a young person</span>
                <span className="headline-italic block text-spark">build what&rsquo;s next.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-white/80">
                Every SIYS program is free for youth ages 14 to 25. That&rsquo;s only possible because people like you give.
              </p>
              <dl className="grid max-w-lg grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                    <dd className="text-2xl font-black md:text-3xl">{s.value}</dd>
                    <dt className="mt-1 text-xs text-white/70">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative">
              <HandNote color="text-spark" flip className="absolute -top-16 right-6 hidden lg:block">every gift counts</HandNote>
              <GiveWidget />
            </div>
          </div>
        </section>

        {/* 02 WHY IT MATTERS */}
        <section className="mx-3 mt-3 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Free for youth.</span>
                <span className="headline-italic block text-purple">Not free to run.</span>
              </h2>
              {/* One real journey, told as before and after */}
              <div className="mt-8 overflow-hidden rounded-[24px] border border-ink/10">
                <div className="bg-mist p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Before SIYS</p>
                  <p className="mt-1 text-lg font-black">&ldquo;…animation only being a thought in my head&hellip;&rdquo;</p>
                </div>
                <div className="bg-purple p-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-spark">Six months later</p>
                  <p className="mt-1 text-lg font-black">&ldquo;…to achieving it six months later. Dreams don&rsquo;t have to be dreams.&rdquo;</p>
                  <p className="mt-2 text-sm text-white/70">SIYS graduate, Google review</p>
                </div>
              </div>
            </div>
            <ol className="grid gap-3">
              {why.map((w) => (
                <li key={w.n} className="flex gap-5 rounded-[24px] border border-ink/10 p-6">
                  <span className="text-3xl font-black text-purple">{w.n}</span>
                  <div>
                    <h3 className="text-xl font-black">{w.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{w.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 WHERE YOUR GIFT GOES */}
        <section className="mx-3 mt-3 rounded-[28px] bg-paper px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl">
              <span className="headline block">Where your</span>
              <span className="headline-italic block">gift goes</span>
            </h2>
            <p className="max-w-sm text-ink-soft">Every dollar stays in the program, from the first workshop to graduation night.</p>
          </div>
          <div className="mt-10 grid gap-3 lg:grid-cols-[1fr_1.6fr]">
            <div className="relative min-h-72 overflow-hidden rounded-[24px]">
              <Image src={buildImage} alt="A SIYS graduate pitching her venture at the graduation showcase" fill placeholder="blur" sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover object-[70%_center]" />
              <span className="absolute bottom-4 left-4 -rotate-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-lg">
                Graduation night, made possible by donors
              </span>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {uses.map((u) => (
                <li key={u.title} className={`rounded-[24px] p-5 ${u.tone}`}>
                  <p className="font-black">{u.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{u.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03b IN THEIR WORDS: real reviews as taped notes */}
        <section className="mx-3 mt-3 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl">
              <span className="headline block">What your gift</span>
              <span className="headline-italic block">sounds like</span>
            </h2>
            <p className="max-w-sm text-ink-soft">Real words from youth and families after the program.</p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {voices.map((v) => (
              <li key={v.text} className={`relative rounded-[20px] p-6 pt-8 shadow-[0_18px_40px_-28px_rgba(35,18,18,0.5)] ${v.tone} ${v.tilt}`}>
                <span aria-hidden="true" className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 rounded-sm ${v.tape}`} />
                <p className="text-lg font-bold leading-snug">&ldquo;{v.text}&rdquo;</p>
                <p className="mt-4 text-sm text-ink-soft">{v.who}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 03c WHY SIYS EXISTS: the founder's story, ending in a personal thank-you */}
        <section className="mx-3 mt-3 grid overflow-hidden rounded-[28px] bg-ink text-white md:mx-6 lg:grid-cols-2">
          <div className="relative min-h-80">
            <Image src={highFive} alt="SIYS founder Moose Abdel high-fiving a young participant" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-6 py-12 md:px-12 md:py-16">
            <p className="text-xs font-bold uppercase tracking-wider text-spark">Why SIYS exists</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              <span className="headline block">Pressure makes</span>
              <span className="headline-italic block text-spark">diamonds.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-white/75">
              Our founder, Moose Abdel, started SIYS after seeing the same spark in young people everywhere he went:
              resilience born from necessity. He once picked up a small, jagged black rock and saw what it could become
              under pressure. That&rsquo;s how he sees every young person who walks in the door.
            </p>
            <blockquote className="mt-6 border-l-4 border-spark pl-5 text-lg font-bold leading-snug">
              &ldquo;Entrepreneurship is a powerful gateway for people to realize their dreams, solve problems, earn a living,
              create, and ultimately serve.&rdquo;
              <footer className="mt-2 text-sm font-normal text-white/60">Moose Abdel, Founder</footer>
            </blockquote>
            <HandNote color="text-spark" className="mt-8">Thank you for believing in them ♥</HandNote>
          </div>
        </section>

        {/* 04 WAYS TO GIVE */}
        <section id="give" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <h2 className="text-4xl md:text-5xl">
            <span className="headline block">Choose how</span>
            <span className="headline-italic block">you give</span>
          </h2>

          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {tiers.map((t) => (
              <li key={t.name} className={`relative flex flex-col rounded-[24px] p-6 md:p-7 ${t.tone} ${t.tone === "bg-white" ? "border border-ink/10" : ""}`}>
                {t.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">For businesses</span>
                )}
                <p className="text-sm font-bold uppercase tracking-wider text-ink-soft">{t.name}</p>
                <p className="mt-2 text-3xl font-black">{t.range}</p>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{t.text}</p>
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white hover:bg-purple">
                  {t.cta} <IconArrow />
                </a>
              </li>
            ))}
          </ul>

          {/* What happens after you give */}
          <div className="mt-6 rounded-[24px] bg-paper p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">What happens after you give</p>
            <ol className="mt-5 grid gap-6 md:grid-cols-3">
              {afterSteps.map((st, i) => (
                <li key={st.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-purple font-black text-white">{i + 1}</span>
                  <div>
                    <p className="font-black">{st.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <h3 className="mt-14 text-xs font-bold uppercase tracking-wider text-ink-soft">More ways to help</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {otherWays.map((w) => {
              const external = w.href.startsWith("http") || w.href.startsWith("mailto");
              const Tag = external ? "a" : Link;
              return (
                <li key={w.title} className="flex flex-col rounded-[24px] bg-mist p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xl font-black">{w.title}</p>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold">{w.price}</span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{w.text}</p>
                  <Tag
                    href={w.href}
                    {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-purple-deep hover:underline"
                  >
                    {w.cta} <IconArrow />
                  </Tag>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 05 TRUST + FAQ */}
        <section className="mx-3 mt-3 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Giving with</span>
                <span className="headline-italic block">confidence</span>
              </h2>
              <p className="mt-4 text-ink-soft">
                We publish our impact and our financial statements every year, so you can see exactly what your support does.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={REPORT_PDF} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white hover:bg-purple">
                  Report to the Community ↗
                </a>
                <Link href="/about#reports" className="rounded-full border border-ink/20 px-5 py-3 text-sm font-bold hover:bg-mist">
                  Financial statements
                </Link>
              </div>
            </div>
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

        {/* 06 FINAL CTA */}
        <section className="mx-3 my-3 rounded-[28px] bg-purple px-6 py-16 text-center text-white md:mx-6">
          <h2 className="text-4xl md:text-6xl">
            <span className="headline block">Someone&rsquo;s idea is</span>
            <span className="headline-italic block text-spark">waiting on you.</span>
          </h2>
          <a href={ZEFFY_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-spark px-8 py-4 font-bold text-ink hover:bg-white">
            Donate now <IconArrow />
          </a>
          <p className="mt-4 text-sm text-white/80">
            Questions about giving? <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline underline-offset-4">{CONTACT_EMAIL}</a>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

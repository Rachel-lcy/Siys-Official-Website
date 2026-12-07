import Image from "next/image";
import Link from "next/link";
import { Footer, Nav } from "@/components/Shared";
import { IconArrow } from "@/components/Icons";
import youthConversation from "@/assets/photos/youth-conversation.webp";

export const metadata = {
  title: "MYYAC Mentoring | SIYS",
  description:
    "Mentoring for Youth & Young Adults from Care (MYYAC): monthly, low-barrier workshops, peer connection and life skills for young people in Alberta with care experience.",
};

// ---- Content (edit text here) ----
// Source: siys.ca/myyac-program.
// CONFIRM WITH SIYS before launch: location, session length, cost and whether the intake PDF is still current.

const INTAKE_FORM = "https://www.siys.ca/_files/ugd/a2ebc9_a053e903df584a429cb97e45579a2812.pdf";
const EMAIL = "info@siys.ca";

const eligibility = [
  {
    ages: "16 to 18",
    text: "You are involved with Child Intervention now, or your involvement ended within the past five years.",
    tone: "bg-lilac",
  },
  {
    ages: "18 to 30",
    text: "You are in, or have been in, the Transition to Adulthood Program (TAP) or Advancing Futures.",
    tone: "bg-sky",
  },
];

const format = [
  { title: "Monthly sessions", text: "Planned around who signs up and what works for the group." },
  { title: "Hands-on workshops", text: "Learn by doing, not by sitting through lectures." },
  { title: "Peer connections", text: "Meet people who understand where you're coming from." },
  { title: "Social activities", text: "Time to relax, have fun and build friendships." },
];

const focus = [
  { title: "Everyday life skills", text: "Practical skills for living on your own and managing day to day." },
  { title: "Supportive relationships", text: "Mentors and peers you can count on." },
  { title: "Confidence for adulthood", text: "Feel ready to handle what comes next." },
  { title: "Leadership and entrepreneurship", text: "Explore your ideas and lead in your community." },
];

const steps = [
  { title: "Download the intake form", text: "A short PDF you can fill in on your phone or computer." },
  { title: "Send it to us", text: `Email it to ${EMAIL}. A caseworker or support worker can help you.` },
  { title: "We'll reach out", text: "Our team will get in touch about the next session." },
];

// ---- Page ----

export default function MyyacPage() {
  return (
    <>
      <Nav current="Programs" />

      <main>
        {/* HERO */}
        <section className="mx-3 mt-3 grid overflow-hidden rounded-[28px] bg-ink text-white md:mx-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="px-6 py-14 md:px-12 md:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/programs/dream-plan-build" className="hover:text-white">Programs</Link>
              <span aria-hidden="true"> / </span>
              <span>MYYAC</span>
            </nav>
            <p className="mt-8 inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-spark">
              Alberta Mentoring Program · MYYAC
            </p>
            <h1 className="mt-6 text-5xl md:text-7xl">
              <span className="headline block">You don&rsquo;t have</span>
              <span className="headline-italic block text-spark">to do it alone.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Mentoring for Youth &amp; Young Adults from Care (MYYAC) brings young people with care experience together
              every month for workshops, friendship and support as they step into adulthood.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={INTAKE_FORM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-bold text-ink hover:bg-white">
                Get the intake form <IconArrow />
              </a>
              <a href="#eligible" className="rounded-full border border-white/30 px-6 py-3.5 font-medium hover:bg-white/10">
                Am I eligible? ↓
              </a>
            </div>
            <p className="mt-6 text-sm text-white/60">Low-barrier and easy to join · Ages 16 to 30 · Alberta</p>
          </div>
          <div className="relative min-h-72">
            <Image src={youthConversation} alt="Young people talking together at a SIYS session" fill priority placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </section>

        {/* ELIGIBILITY */}
        <section id="eligible" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">Who can</span>
                <span className="headline-italic block">join</span>
              </h2>
              <p className="mt-4 text-ink-soft">If either of these describes you, you&rsquo;re welcome here.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {eligibility.map((e) => (
                <li key={e.ages} className={`rounded-[24px] p-6 md:p-7 ${e.tone}`}>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Ages</p>
                  <p className="headline mt-1 text-4xl">{e.ages}</p>
                  <p className="mt-4 leading-relaxed">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 rounded-2xl bg-mist px-5 py-4 text-sm text-ink-soft">
            Not sure if you qualify? Email <a href={`mailto:${EMAIL}`} className="font-bold text-purple-deep underline">{EMAIL}</a> and
            we&rsquo;ll figure it out together. You don&rsquo;t need to share your story to ask.
          </p>
        </section>

        {/* WHAT IT LOOKS LIKE + FOCUS */}
        <section className="mx-3 mt-3 rounded-[28px] bg-paper px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">What it</span>
                <span className="headline-italic block">looks like</span>
              </h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {format.map((f) => (
                  <li key={f.title} className="rounded-[20px] bg-white p-5">
                    <p className="font-bold">{f.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{f.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl">
                <span className="headline block">What we</span>
                <span className="headline-italic block">focus on</span>
              </h2>
              <ul className="mt-8 divide-y divide-ink/10 rounded-[24px] bg-white px-6">
                {focus.map((f, i) => (
                  <li key={f.title} className="flex gap-4 py-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-xs font-black text-white">{i + 1}</span>
                    <div>
                      <p className="font-bold">{f.title}</p>
                      <p className="text-sm text-ink-soft">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-soft">All mentorship is culturally responsive.</p>
            </div>
          </div>
        </section>

        {/* HOW TO JOIN */}
        <section className="mx-3 my-3 rounded-[28px] bg-purple px-6 py-14 text-white md:mx-6 md:px-12 md:py-20">
          <h2 className="text-4xl md:text-5xl">
            <span className="headline block">Joining takes</span>
            <span className="headline-italic block text-spark">three steps</span>
          </h2>
          <ol className="mt-10 grid gap-3 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-[24px] bg-white/10 p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-spark font-black text-ink">{i + 1}</span>
                <p className="mt-5 text-xl font-black">{s.title}</p>
                <p className="mt-1 text-sm text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={INTAKE_FORM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-bold text-ink hover:bg-white">
              Download intake form (PDF) <IconArrow />
            </a>
            <a href={`mailto:${EMAIL}?subject=MYYAC%20question`} className="rounded-full border border-white/40 px-7 py-3.5 font-bold hover:bg-white/10">
              Email {EMAIL}
            </a>
          </div>
          <p className="mt-8 text-sm text-white/70">
            Ages 14 to 25 and want to build a business idea?{" "}
            <Link href="/programs/dream-plan-build" className="font-bold underline underline-offset-4">See Dream It · Plan It · Build It</Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

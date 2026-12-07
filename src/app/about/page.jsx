import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Footer, Nav } from "@/components/Shared";
import { StickyNav } from "@/components/StickyNav";
import { IconArrow } from "@/components/Icons";
import siysIconLight from "@/assets/brand/siys-icon-light.png";
import communityGroup from "@/assets/photos/community-group.webp";
import pBrandon from "@/assets/people/brandon-pentz.webp";
import pCrystal from "@/assets/people/crystal-brown.webp";
import pValentina from "@/assets/people/valentina-fenton.webp";
import pPriscilla from "@/assets/people/priscilla-cherry.webp";
import pTim from "@/assets/people/tim-lipp.webp";
import pJacqueline from "@/assets/people/jacqueline-musabende.webp";
import pOlabode from "@/assets/people/olabode-adegbayike.webp";
import pDave from "@/assets/people/dave-cree.webp";
import pAnthony from "@/assets/people/anthony-cameron.webp";
import pNatheer from "@/assets/people/natheer-hay.webp";
import pTracy from "@/assets/people/tracy-borreson.webp";
import pTeigan from "@/assets/people/teigan-kopec.webp";
import pAbdul from "@/assets/people/abdul-basit-ahmed.webp";
import pShirley from "@/assets/people/shirley-steinberg.webp";

export const metadata = {
  title: "About us | SIYS",
  description:
    "Struggle Is Your Success is a Black-led, human-centered nonprofit in Calgary helping youth ages 14 to 25 turn struggle into success through mentorship, entrepreneurship and community care.",
};

// ---- Content (edit text here) ----
// Sources: siys.ca (About Us, Our Culture, Meet the Team, Board Members, Reports) and the SIYS website brief.
// CONFIRM WITH SIYS before launch: team list, board list, founder credentials and report links.

const FOUNDER_PHOTO = "/founder/moose.jpg";

const stats = [
  { value: "650+", label: "Youth reached" },
  { value: "450+", label: "Graduates and alumni" },
  { value: "45+", label: "Community partners" },
  { value: "98%", label: "Positive mindset change" },
];

const journey = ["Pressure", "Struggle", "Growth", "Purpose", "Success"];

const founderFacts = [
  "Founder, President and CEO of SIYS",
  "Harvard Business School Online certified strategist",
  "ASTech Award recognized",
  "Co-Chair, Calgary Police Service Black Advisory Committee",
  "Avenue Calgary Innovator of the Week",
];

const approach = [
  { word: "Inspire", title: "Discover passion and purpose", text: "Hands-on workshops help youth find their strengths and see adversity as a launchpad.", tone: "bg-lilac" },
  { word: "Guide", title: "One-on-one mentorship", text: "Youth are paired with business leaders, social workers and community innovators.", tone: "bg-sky" },
  { word: "Motivate", title: "Real-world skills", text: "Financial literacy, conflict resolution, pitching and civic leadership, ending in a graduation ceremony.", tone: "bg-peach" },
];

const values = [
  { name: "Resilience", text: "We treat challenges as chances to grow.", tone: "bg-lilac" },
  { name: "Inclusivity", text: "We celebrate diversity and make room for everyone to belong.", tone: "bg-sky" },
  { name: "Empowerment", text: "We equip youth to thrive with confidence and real skills.", tone: "bg-peach" },
  { name: "Community", text: "We lift each other up and show up for one another.", tone: "bg-lime" },
  { name: "Innovation", text: "We embrace creativity and forward thinking.", tone: "bg-lilac" },
];

const careItems = ["Educational resources", "Household essentials", "Food and warm clothes", "Direct help for families"];

const audiences = [
  "Youth ages 14 to 25",
  "BIPOC youth",
  "Newcomers and refugees",
  "Under-resourced communities",
  "Youth rebuilding after the justice system",
  "Young community builders",
];

// Add LinkedIn URLs to `linkedin` when SIYS shares them; a small "in" button appears automatically.

// What the "questions before you apply" banner lists. It points to SIYS, not one person,
// so it stays correct if the team changes.
const CONTACT_EMAIL = "info@siys.ca";
const askTopics = ["Dates and location", "Which format fits you", "Questions from parents", "Getting to sessions"];

// Photo tiles. `ask` = what a student can ask this person about (shown as a sticker on the photo).
const crew = [
  { name: "Crystal Brown", role: "Program Coordinator", photo: pCrystal, ask: "Ask me about signing up", tone: "bg-sky", tilt: "rotate-1", zoom: "scale-[1.3]" },
  { name: "Valentina Fenton", role: "Youth Workshop Specialist", photo: pValentina, ask: "Ask me about workshops", tone: "bg-lilac", tilt: "-rotate-2" },
  { name: "Priscilla Cherry", role: "Entrepreneurship and Skills Coach", photo: pPriscilla, ask: "Ask me about your idea", tone: "bg-peach", tilt: "rotate-2" },
  { name: "Tim Lipp", role: "Youth Leadership and Public Speaking", photo: pTim, ask: "Ask me about pitching", tone: "bg-lilac", tilt: "-rotate-1" },
  { name: "Brandon Pentz", role: "Director of Impact and Evaluation", photo: pBrandon, ask: "I measure what works", tone: "bg-lime", tilt: "rotate-2" },
];

// Chair and Vice Chair get the larger cards; everyone else is in the compact grid
const boardLeads = [
  { name: "Dr. Jacqueline Musabende", role: "Chair", focus: "Higher education and global business strategy", photo: pJacqueline },
  { name: "Olabode (Samuel) Adegbayike", role: "Vice Chair", focus: "Enterprise risk and financial governance", photo: pOlabode },
];

const board = [
  { name: "Dave Cree", role: "Head of Strategy", focus: "Community engagement and strategic alliances", photo: pDave },
  { name: "Tracy Borreson", role: "Head of HR", focus: "Brand strategy and authentic marketing", photo: pTracy },
  { name: "Anthony G. Cameron", role: "Secretary", focus: "Legal advisory and corporate governance", photo: pAnthony },
  { name: "Natheer Hay", role: "Treasurer", focus: "Civic leadership and philanthropic development", photo: pNatheer },
];

const boardMembers = [
  { name: "Teigan Kopec", role: "Board member", focus: "Youth advocacy and public policy", photo: pTeigan },
  { name: "Abdul Basit Ahmed", role: "Board member", focus: "Technology architecture and digital systems", photo: pAbdul },
  { name: "Dr. Shirley Steinberg", role: "Board member", focus: "Youth studies and transformative pedagogy", photo: pShirley },
];

const communityReport = {
  title: "Report to the Community",
  text: "Our programs, our youth and the difference your support makes, in one report.",
  href: "https://www.siys.ca/_files/ugd/7f53af_23b656fb8a8442f09794f4ad2157d27b.pdf",
};

const financials = [2025, 2024, 2023, 2022].map((year) => ({
  year,
  href: `https://www.siys.ca/financial-reports/financial-statements-${year}`,
}));

const PAGE_LINKS = [
  { href: "#story", label: "Our story" },
  { href: "#culture", label: "Culture" },
  { href: "#team", label: "Team and board" },
  { href: "#reports", label: "Reports" },
];

// ---- Helpers ----

function hasFile(publicPath) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

function LinkedIn({ href, name, light = false }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
      className={`grid h-8 w-8 place-items-center rounded-full text-xs font-black ${light ? "bg-white/15 text-white hover:bg-white/25" : "bg-ink text-white hover:bg-purple"}`}
    >
      in
    </a>
  );
}

function BoardCard({ person: p }) {
  // Phones: photo left, text right (one per row). Larger screens: centred card.
  return (
    <li className="flex items-center gap-4 rounded-[24px] border border-white/10 p-4 sm:flex-col sm:gap-0 sm:p-5 sm:text-center">
      <Image src={p.photo} alt={`Portrait of ${p.name}`} placeholder="blur" sizes="96px" className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-20 sm:w-20" />
      <div className="min-w-0 flex-1 sm:flex sm:flex-col sm:items-center">
        <p className="text-xs font-bold uppercase tracking-wider text-spark sm:mt-4">{p.role}</p>
        <p className="mt-1 font-bold leading-tight">{p.name}</p>
        <p className="mt-1 text-xs text-white/60 sm:text-sm">{p.focus}</p>
        <div className="mt-3 empty:hidden"><LinkedIn href={p.linkedin} name={p.name} light /></div>
      </div>
    </li>
  );
}

function SectionHead({ eyebrow, bold, italic, children }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">{eyebrow}</p>
      <h2 className="mt-3 text-4xl md:text-5xl">
        <span className="headline block">{bold}</span>
        <span className="headline-italic block">{italic}</span>
      </h2>
      {children && <p className="mt-4 leading-relaxed text-ink-soft">{children}</p>}
    </div>
  );
}

// ---- Page ----

export default function AboutPage() {
  const hasPhoto = hasFile(FOUNDER_PHOTO);

  return (
    <>
      <Nav current="About us" />
      <StickyNav links={PAGE_LINKS} />

      <main>
        {/* 01 HERO */}
        <section className="relative mx-3 mt-3 overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-white md:mx-6 md:px-12 md:py-20">
          <Image src={communityGroup} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover opacity-25" />
          <div className="relative">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true"> / </span>
              <span>About us</span>
            </nav>
            <p className="mt-8 inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-spark">
              Black-led · Human-centered · Calgary, Alberta
            </p>
            <h1 className="mt-6 text-5xl md:text-7xl">
              <span className="headline block">From pressure</span>
              <span className="headline-italic block text-spark">to purpose.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              Struggle Is Your Success (SIYS) is a nonprofit for youth ages 14 to 25. Through mentorship, entrepreneurship
              and community care, we help young people from BIPOC, newcomer and under-resourced communities turn lived
              barriers into lasting opportunity.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {PAGE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block rounded-full border border-white/30 px-4 py-2 text-sm font-medium hover:bg-white/10">
                    {l.label} ↓
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                  <dd className="text-3xl font-black tracking-tight md:text-4xl">{s.value}</dd>
                  <dt className="mt-1 text-xs text-white/70">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 02 OUR STORY */}
        <section id="story" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
            <figure className="mx-auto w-full max-w-sm lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink">
                {hasPhoto ? (
                  <Image src={FOUNDER_PHOTO} alt="Portrait of Musap “Moose” Abdel, founder of SIYS" fill sizes="(min-width: 1024px) 22rem, 90vw" className="object-cover" />
                ) : (
                  <div className="grid h-full place-items-center">
                    <Image src={siysIconLight} alt="" className="h-24 w-auto" />
                  </div>
                )}
              </div>
              <figcaption className="mt-4 rounded-[24px] bg-mist p-5">
                <p className="text-lg font-black">Musap &ldquo;Moose&rdquo; Abdel</p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
                  {founderFacts.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span aria-hidden="true" className="text-purple">◆</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </figcaption>
            </figure>

            <div>
              <SectionHead eyebrow="Our story" bold="Forged in fire," italic="not in a boardroom" />
              <ol aria-label="The diamond journey" className="mt-8 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                {journey.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1.5 ${i === journey.length - 1 ? "bg-purple text-white" : "bg-lilac text-purple-deep"}`}>{step}</span>
                    {i < journey.length - 1 && <span aria-hidden="true" className="text-ink/30">→</span>}
                  </li>
                ))}
              </ol>
              <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
                <p>
                  SIYS began on a basketball court under the lights. After a hard-fought game, a young Musap &ldquo;Moose&rdquo;
                  Abdel shouted the words that became a movement:{" "}
                  <strong className="text-ink">&ldquo;Struggle is my success.&rdquo;</strong>
                </p>
                <p>
                  Moose&rsquo;s own journey took him from Sudan and Saudi Arabia to Kenya and then Canada. Everywhere he went, he
                  saw the same spark in young people: resilience born from necessity.
                </p>
                <p>
                  One day he picked up a small black rock, jagged and unpolished. People pass rocks like that every day. But
                  under enough heat and pressure, carbon becomes a diamond. That rock became the SIYS symbol, and the
                  reason our logo is a diamond.
                </p>
              </div>
              <blockquote className="mt-10 rounded-[24px] bg-ink p-7 text-white md:p-9">
                <p className="text-xl font-black leading-snug md:text-2xl">
                  &ldquo;Entrepreneurship is a powerful gateway for people to realize their dreams, solve problems, earn a
                  living, create, and ultimately serve.&rdquo;
                </p>
                <footer className="mt-4 text-sm text-spark">Moose Abdel, Founder</footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 03 MISSION, VISION, APPROACH */}
        <section className="mx-3 mt-3 rounded-[28px] bg-paper px-6 py-14 md:mx-6 md:px-12">
          <div className="grid gap-3 md:grid-cols-2">
            <article className="rounded-[24px] bg-purple p-7 text-white md:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-spark">Our mission</p>
              <p className="mt-3 text-2xl font-black leading-snug md:text-3xl">
                Inspire youth through mentorship, entrepreneurship training and community support.
              </p>
            </article>
            <article className="rounded-[24px] bg-white p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">Our vision</p>
              <p className="mt-3 text-2xl font-black leading-snug md:text-3xl">
                A future where every young person, whatever their background, can overcome adversity and reach their potential.
              </p>
            </article>
          </div>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {approach.map((a) => (
              <li key={a.word} className={`rounded-[24px] p-6 ${a.tone}`}>
                <p className="headline text-3xl">{a.word}</p>
                <p className="mt-3 font-bold">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{a.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 04 CULTURE */}
        <section id="culture" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <SectionHead eyebrow="Our SIYS culture" bold="Five values" italic="we live by">
            Rooted in social work, our culture is built on togetherness, inclusion, empowerment and service.
          </SectionHead>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.name} className={`flex flex-col rounded-[24px] p-6 ${v.tone}`}>
                <span className="text-sm font-black text-ink/40">0{i + 1}</span>
                <h3 className="headline mt-6 text-2xl">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid gap-6 rounded-[24px] bg-ink p-7 text-white md:grid-cols-[1.2fr_1fr] md:items-center md:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-spark">Community care</p>
              <h3 className="mt-3 text-3xl font-black">No youth is left behind.</h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Some needs can&rsquo;t wait for graduation. Beyond our programs, we support youth and families directly, so
                they can focus on their goals.
              </p>
              <Link href="/#get-involved" className="mt-6 inline-flex items-center gap-2 rounded-full bg-spark px-5 py-3 text-sm font-bold text-ink hover:bg-white">
                Donate money or items <IconArrow />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-2">
              {careItems.map((c) => (
                <li key={c} className="rounded-2xl bg-white/10 p-4 text-sm font-bold">{c}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-soft">Who we serve</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <li key={a} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium">{a}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-soft">Our focus is BIPOC youth, and our doors are open to every young person.</p>
          </div>
        </section>

        {/* 05 TEAM AND BOARD */}
        <section id="team" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-paper px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <SectionHead eyebrow="Team and board" bold="The people" italic="behind SIYS">
            A small team of contractors and a volunteer board, each bringing their own expertise and lived experience.
          </SectionHead>

          {/* THE TEAM: bento grid. Who youth actually meet comes first. */}
          <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-2xl font-black md:text-3xl">The crew you&rsquo;ll meet</h3>
            <p className="text-sm text-ink-soft">Facilitators and staff who run every cohort</p>
          </div>

          {/* Everyone the same size: the team works as equals */}
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {crew.map((p) => (
              <li key={p.name} className={`group relative overflow-hidden rounded-[28px] ${p.tone}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={p.photo} alt={`Portrait of ${p.name}`} placeholder="blur" sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw" className={`object-cover transition-transform duration-500 group-hover:scale-105 ${p.zoom ?? ""}`} fill />
                  <span className={`absolute left-3 top-3 max-w-[85%] rounded-2xl bg-white px-3 py-1.5 text-[11px] font-bold leading-tight shadow-lg md:text-xs ${p.tilt}`}>
                    {p.ask}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2 p-4">
                  <div>
                    <p className="font-black leading-tight md:text-lg">{p.name}</p>
                    <p className="mt-0.5 text-xs text-ink-soft md:text-sm">{p.role}</p>
                  </div>
                  <LinkedIn href={p.linkedin} name={p.name} />
                </div>
              </li>
            ))}
          </ul>

          {/* Questions banner: points to SIYS, not one person */}
          <div className="mt-3 grid gap-6 rounded-[28px] bg-white p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
            <div>
              <p className="headline text-2xl md:text-3xl">
                Questions before <span className="headline-italic text-purple">you apply?</span>
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {askTopics.map((t) => (
                  <li key={t} className="flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-sm">
                    <span aria-hidden="true" className="grid h-4 w-4 place-items-center rounded-full bg-lime text-[9px] text-ink">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT_EMAIL}?subject=Question%20about%20SIYS%20programs`} className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3 text-sm font-bold text-white hover:bg-purple-deep">
                Ask our team <IconArrow />
              </a>
              <Link href="/apply" className="rounded-full border border-ink/20 px-6 py-3 text-sm font-bold hover:bg-mist">
                Apply free
              </Link>
            </div>
          </div>

          {/* BOARD: dark panel, quieter. Matters most to partners and funders. */}
          <div className="mt-16 rounded-[28px] bg-ink p-6 text-white md:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-spark">Governance</p>
                <h3 className="mt-2 text-3xl md:text-4xl">
                  <span className="headline">Board of </span>
                  <span className="headline-italic">directors</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm text-white/70">
                Volunteers from academia, finance, law and community development who keep SIYS accountable.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {boardLeads.map((p) => (
                <li key={p.name} className="flex items-center gap-5 rounded-[24px] bg-white/10 p-4 md:p-5">
                  <Image src={p.photo} alt={`Portrait of ${p.name}`} placeholder="blur" sizes="112px" className="h-20 w-20 shrink-0 rounded-[20px] object-cover md:h-24 md:w-24" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-spark">{p.role}</p>
                    <p className="mt-1 text-lg font-black leading-tight">{p.name}</p>
                    <p className="mt-1 text-sm text-white/65">{p.focus}</p>
                  </div>
                  <LinkedIn href={p.linkedin} name={p.name} light />
                </li>
              ))}
            </ul>

            {/* Officers and leads (4), then board members (3). Same card everywhere so rows line up. */}
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {board.map((p) => (
                <BoardCard key={p.name} person={p} />
              ))}
            </ul>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {boardMembers.map((p) => (
                <BoardCard key={p.name} person={p} />
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-lilac p-6">
            <p className="font-bold">Want to share your skills with Alberta&rsquo;s next young founders?</p>
            <Link href="/volunteer" className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-3 text-sm font-bold text-white hover:bg-purple-deep">
              Volunteer or mentor <IconArrow />
            </Link>
          </div>
        </section>

        {/* 06 REPORTS AND FINANCIALS */}
        <section id="reports" className="mx-3 mt-3 scroll-mt-24 rounded-[28px] bg-white px-6 py-14 md:mx-6 md:px-12 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <SectionHead eyebrow="Reports and financials" bold="Open books," italic="real impact">
              We publish our impact and our finances so youth, families, partners and funders can see where support goes.
            </SectionHead>
            <div className="space-y-3">
              <a href={communityReport.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 rounded-[24px] bg-ink p-6 text-white md:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-spark">Impact report · PDF</p>
                  <p className="mt-2 text-2xl font-black">{communityReport.title}</p>
                  <p className="mt-1 text-sm text-white/70">{communityReport.text}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-spark text-ink transition-transform group-hover:translate-x-1">↗</span>
              </a>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {financials.map((f) => (
                  <li key={f.year}>
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className="block rounded-[20px] border border-ink/10 p-5 hover:border-purple hover:bg-lilac">
                      <span className="block text-2xl font-black">{f.year}</span>
                      <span className="mt-1 block text-xs text-ink-soft">Financial statement ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 07 CTA */}
        <section className="mx-3 my-3 rounded-[28px] bg-purple px-6 py-16 text-center text-white md:mx-6">
          <h2 className="text-4xl md:text-6xl">
            <span className="headline block">Your struggle can</span>
            <span className="headline-italic block text-spark">be your start.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/apply" className="inline-flex items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-bold text-ink hover:bg-white">
              Apply free <IconArrow />
            </Link>
            <Link href="/#stories" className="rounded-full border border-white/40 px-7 py-3.5 font-bold hover:bg-white/10">
              Read youth stories
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

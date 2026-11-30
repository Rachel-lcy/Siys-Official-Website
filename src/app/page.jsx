import Image from "next/image";
import Link from "next/link";
import { Footer, Nav, SectionTitle, Squiggle, HandNote } from "@/components/Shared";
import heroImage from "@/assets/hero-mentoring.jpg";
import dreamImage from "@/assets/program/dream.webp";
import planImage from "@/assets/program/plan.webp";
import buildImage from "@/assets/program/build.webp";
import { PartnerWall } from "@/components/PartnerWall";
import { DeliveryPartners } from "@/components/DeliveryPartners";
import { PressStrip } from "@/components/PressStrip";
import { FounderStory } from "@/components/FounderStory";
import { VideoSection } from "@/components/VideoSection";
import { IconArrow, IconCap, IconHandshake, IconHeart, IconSpark, IconUsers } from "@/components/Icons";
import { Testimonials } from "@/components/Testimonials";
import highFiveImage from "@/assets/photos/mentor-high-five.webp";



const stats = [
  { value: "650", label: "Youth impacted", note: "BIPOC, newcomer and underserved youth across Alberta", tone: "bg-peach", Icon: IconUsers },
  { value: "450", label: "Program graduates", note: "Completed Dream It · Plan It · Build It", tone: "bg-sky", Icon: IconCap },
  { value: "45", label: "Community partners", note: "Businesses, foundations and government", tone: "bg-lime", Icon: IconHandshake },
];

const stages = [
  {
    step: "01",
    name: "Dream it",
    weeks: "Weeks 1 to 2",
    text: "Find your strengths, turn lived experience into insight, and shape an idea with your mentor.",
    tone: "bg-lilac",
    image: dreamImage,
    alt: "A SIYS facilitator leading a workshop with youth around a table",
    position: "object-center",
  },
  {
    step: "02",
    name: "Plan it",
    weeks: "Weeks 3 to 4",
    text: "Budgeting, pricing, a one-page lean canvas, and your brand: values, colours, logo and tagline.",
    tone: "bg-sky",
    image: planImage,
    alt: "A group of SIYS youth, mentors and community members smiling together",
    position: "object-center",
  },
  {
    step: "03",
    name: "Build it",
    weeks: "Week 5",
    text: "Pitch to community judges and celebrate at the Entrepreneurial Graduation Ceremony.",
    tone: "bg-peach",
    image: buildImage,
    alt: "A young woman pitching her venture, Fair & Care, at a SIYS showcase",
    position: "object-[70%_center]",
  },
];

// To add a photo: put it in src/assets/stories/, import it at the top of this file,
// then add photo: theImport to that person's line below.
const stories = [
  { name: "Amari K.", age: 19, venture: "EcoThreads Calgary", tag: "Young founder", quote: "My mentor looked at my sketchbooks and said, this is your competitive edge.", tone: "bg-lilac", dot: "bg-purple" },
  { name: "Tariq M.", age: 21, venture: "Urban Tech Collective", tag: "Now a mentor", quote: "SIYS gave me mentors who actually picked up the phone. Now I mentor two youth myself.", tone: "bg-sky", dot: "bg-cyan-deep" },
  { name: "Zahra A.", age: 18, venture: "Youth arts initiative", tag: "Youth ambassador", quote: "Leadership is having the courage to solve a problem for your neighbours.", tone: "bg-peach", dot: "bg-[#e2733a]" },
  { name: "Marcus T.", age: 20, venture: "Apex Visual Media", tag: "Young founder", quote: "SIYS turned my hobby into a real business with real clients.", tone: "bg-lime", dot: "bg-[#5f8a1c]" },
];

function initials(name) {
  return name.split(" ").map((p) => p[0]).join("").replace(".", "");
}

// Shows the person's photo if the story has one, otherwise their initials.
// Only use real photos of the actual person, shared with their consent.
function Avatar({ story, className }) {
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full font-black ${className}`}>
      {story.photo ? (
        <Image src={story.photo} alt={`Portrait of ${story.name}`} fill sizes="80px" className="object-cover" />
      ) : (
        initials(story.name)
      )}
    </span>
  );
}

// ---- Page ----

export default function Home() {
  return (
    <>
      {/* 01 HERO */}
      <div className="relative mx-3 mt-3 overflow-hidden rounded-[28px] bg-paper md:mx-6 md:mt-6">
        {/* Abstract background shapes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-lilac/70" />
          <div className="absolute right-[34%] top-40 hidden h-24 w-24 rounded-full bg-lime lg:block" />
          <div className="absolute right-[6%] top-[24rem] hidden h-16 w-16 rounded-full border-[3px] border-ink/15 lg:block" />
        </div>

        <div className="relative">
          <Nav />
          <section className="px-6 pb-6 md:px-10">
            <div className="grid items-start gap-10 lg:grid-cols-[1.9fr_1fr]">
              <div className="space-y-5 pt-8 md:pt-12">
                <p className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-purple px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  <IconSpark width="14" height="14" /> Free for youth ages 14 to 25
                </p>
                <h1 className="text-[3.2rem] sm:text-7xl lg:text-[4.6rem] xl:text-[5.2rem] 2xl:text-[6.4rem]">
                  <span className="headline block">Your struggle</span>
                  <span className="headline-italic block text-purple">
                    builds your <span className="marker">future</span>
                  </span>
                </h1>
              </div>

              {/* Hero photo: wide on phones and tablets, tall on desktop */}
              <div className="relative z-10 lg:row-span-2 lg:pt-12">
                <figure className="relative aspect-[4/3] overflow-hidden rounded-[28px] border-[6px] border-white bg-lilac shadow-[0_30px_60px_-30px_rgba(35,18,18,0.5)] sm:aspect-[16/10] lg:aspect-square">
                  <Image
                    src={heroImage}
                    alt="A young woman and her mentor working together on a laptop"
                    fill
                    priority
                    placeholder="blur"
                    sizes="(min-width: 1024px) 34vw, (min-width: 768px) 90vw, 100vw"
                    className="object-cover object-[30%_center]"
                  />
                </figure>
                <HandNote className="absolute -left-48 bottom-[8.5rem] hidden -rotate-6 xl:block">
                  you&apos;ve got this!
                </HandNote>
                <div className="absolute bottom-4 left-4 flex -rotate-3 items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-[0_12px_30px_-18px_rgba(35,18,18,0.6)] lg:-left-10 lg:bottom-20">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-lime">✓</span> Mentor matched
                </div>
                <div className="absolute right-4 top-4 flex rotate-3 items-center gap-2 rounded-2xl bg-ink px-3 py-2 text-xs font-bold text-white lg:-right-3 lg:top-12">
                  Pitch day ready
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[28px] bg-lilac p-7 md:p-9 lg:-mr-[56%] lg:pr-[45%]">
                <Squiggle className="pointer-events-none absolute -bottom-6 left-0 h-48 w-full text-purple/45" />
                <div className="relative max-w-md space-y-6">
                  <p className="text-lg leading-relaxed">
                    Free entrepreneurship, mentorship and leadership programs for BIPOC, newcomer and underserved youth
                    across Alberta. Turn what you&#39;ve been through into what you build next.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href="/apply"
                      className="inline-flex items-center gap-2 rounded-full bg-purple px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-purple-deep"
                    >
                      Join a program <IconArrow />
                    </Link>
                    <Link href="/#get-involved" className="text-sm font-medium text-ink underline underline-offset-4 hover:text-purple-deep">
                      Support youth
                    </Link>
                  </div>
                  <p className="pt-4 text-sm text-ink-soft">
                    Calgary, Alberta · Black-led · Human-centered
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 01b AS SEEN ON */}
      <PressStrip />

      {/* 02 IMPACT */}
      <section aria-labelledby="impact" className="reveal mx-3 mt-3 rounded-[28px] bg-white px-3 py-14 md:mx-6 md:px-4">
        <h2 id="impact" className="sr-only">Our impact</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {stats.map(({ value, label, note, tone, Icon }) => (
            <div key={label} className={`lift flex min-h-64 flex-col justify-between rounded-[28px] p-7 ${tone}`}>
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white">
                  <Icon />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Impact</span>
              </div>
              <div>
                <p className="text-7xl font-black tracking-tighter md:text-8xl">
                  {value}
                  <span className="text-purple">+</span>
                </p>
                <p className="headline-italic mt-1 text-2xl">{label}</p>
                <p className="mt-2 text-sm text-ink-soft">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 02b FOUNDER STORY */}
      <FounderStory />

      {/* 03 DREAM PLAN BUILD */}
      <section id="program" className="reveal mx-3 mt-3 rounded-[28px] bg-ink px-6 py-16 text-white md:mx-6 md:px-10 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="text-5xl md:text-7xl">
            <span className="headline block">Dream it. Plan it.</span>
            <span className="headline-italic block text-spark">build it.</span>
          </h2>
          <div className="max-w-sm space-y-5">
            <p className="leading-relaxed text-white/75">
              Our flagship 5-week journey takes youth from an idea to a pitch, with a mentor beside them the whole way.
            </p>
            <Link href="/apply" className="inline-flex items-center gap-2 rounded-full bg-spark px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-white">
              Apply for the next cohort <IconArrow />
            </Link>
          </div>
        </div>

        <ol className="mt-14 grid gap-4 md:grid-cols-3 md:gap-6">
          {stages.map(({ step, name, weeks, text, tone, image, alt, position }, i) => (
            <li key={step} className="relative">
              <article className={`lift flex h-full flex-col gap-6 rounded-[28px] p-6 text-ink ${tone}`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-sm font-black text-white">{step}</span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wider">{weeks}</span>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className={`object-cover ${position}`}
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="headline text-4xl">{name}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{text}</p>
                </div>
              </article>
              {i < stages.length - 1 && (
                <span aria-hidden="true" className="absolute -right-6 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-4 border-ink bg-purple text-white md:grid">
                  <IconArrow />
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center text-sm text-white/60">Graduates join the SIYS alumni network and ongoing mentorship.</p>
      </section>

      {/* VIDEOS */}
      <VideoSection />

      {/* 04 COMMUNITY */}
       <Testimonials />

      {/* 05 WHY SIYS */}
      <section id="why" className="reveal mx-3 mt-3 rounded-[28px] bg-white px-3 py-14 md:mx-6 md:px-4">
        <div className="px-3 pb-10 md:px-6">
          <SectionTitle bold="Why youth" italic="choose SIYS" />
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.25fr_1fr]">
          <article className="lift relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-[28px] bg-purple p-8 text-white md:p-10 lg:row-span-2">
            <div aria-hidden="true" className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white text-ink">
              <IconUsers />
            </span>
            <div className="relative space-y-4">
              <h3 className="text-5xl md:text-6xl">
                <span className="headline block">One-on-one</span>
                <span className="headline-italic block">mentorship</span>
              </h3>
              <p className="max-w-md leading-relaxed text-white/85">
                Youth are paired with business leaders, social workers and community innovators who offer real-world
                guidance and accountability.
              </p>
              <p className="headline-italic pt-4 text-2xl">Mentors who&rsquo;ve walked the same road.</p>
            </div>
          </article>

          <article className="lift flex min-h-52 flex-col justify-between rounded-[28px] border border-black/10 bg-paper p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">No barriers</p>
            <div>
              <p className="text-7xl font-black tracking-tighter">
                100<span className="text-purple">%</span>
              </p>
              <h3 className="headline-italic text-2xl">tuition-free</h3>
              <p className="mt-2 text-sm text-ink-soft">Workshops, toolkits, meals and transit support are covered by community partners.</p>
            </div>
          </article>

          <article className="lift flex min-h-52 flex-col justify-between rounded-[28px] bg-lime p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Learn by doing</p>
            <div>
              <h3 className="text-4xl">
                <span className="headline block">Real-world</span>
                <span className="headline-italic block">skills</span>
              </h3>
              <p className="mt-2 text-sm text-ink-soft">Financial literacy, pitching, conflict resolution and civic leadership.</p>
            </div>
          </article>
        </div>

        <div className="pt-14">
          <DeliveryPartners />
        </div>

        <div className="px-3 pt-20 md:px-6 md:pt-28">
          <PartnerWall />
        </div>
      </section>

      {/* 06 GET INVOLVED */}
      <section id="get-involved" className="reveal mx-3 my-3 rounded-[28px] bg-paper px-6 py-16 md:mx-6 md:px-10">
        <div className="relative">
          <SectionTitle bold="Your next chapter" italic="starts here" />
          <HandNote flip color="text-ink" className="absolute -bottom-14 left-[19rem] hidden rotate-3 md:block md:left-[22rem]">
            your turn
          </HandNote>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          {/* Main action: the biggest, darkest card with a real photo */}
          <Link
            href="/apply"
            className="lift group relative grid overflow-hidden rounded-[28px] bg-ink text-white md:grid-cols-[1fr_1.1fr] lg:min-h-[28rem]"
          >
            <div className="relative flex flex-col justify-between gap-10 p-8 md:p-10">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-spark">
                  <span className="h-2 w-2 rounded-full bg-spark" /> Youth 14 to 25
                </p>
                <h3 className="mt-6 text-5xl md:text-6xl">
                  <span className="headline block">Join a</span>
                  <span className="headline-italic block text-spark">program</span>
                </h3>
                <p className="mt-4 max-w-xs leading-relaxed text-white/75">
                  Apply for the next free 5-week cohort and get matched with a mentor.
                </p>
              </div>
              <div className="space-y-4">
                <span className="inline-flex items-center gap-3 rounded-full bg-spark px-8 py-4 text-base font-bold text-ink transition-colors group-hover:bg-white">
                  Apply now <IconArrow />
                </span>
                <p className="text-sm text-white/60">5 weeks · Mentor matched · Pitch day</p>
              </div>
            </div>
            <div className="relative min-h-60 overflow-hidden md:min-h-full">
              <Image
                src={highFiveImage}
                alt="SIYS founder Moose Abdel high-fiving a young participant at a SIYS event"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 100vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Fade the photo into the dark card */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent md:bg-[linear-gradient(to_right,var(--color-ink)_0%,transparent_10%)]" />
              <span className="absolute right-4 top-4 rotate-3 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-ink">
                Free to join
              </span>
            </div>
          </Link>

          {/* Secondary actions: two smaller cards stacked on the right */}
          <div className="grid gap-4">
            <Link href="/volunteer" className="lift group relative flex items-center gap-5 overflow-hidden rounded-[28px] bg-sky p-6 md:p-7">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white max-sm:hidden">
                <IconHandshake />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#075e77]">Professionals</p>
                <h3 className="mt-1 text-xl font-black md:text-2xl">Become a mentor</h3>
                <p className="mt-1 text-sm text-ink-soft">Share your experience with a young founder.</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">
                <IconArrow />
                <span className="sr-only">Volunteer</span>
              </span>
            </Link>

            <Link href="/#get-involved" className="lift group relative flex items-center gap-5 overflow-hidden rounded-[28px] bg-peach p-6 md:p-7">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white max-sm:hidden">
                <IconHeart />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#a13f0e]">Supporters</p>
                <h3 className="mt-1 text-xl font-black md:text-2xl">Support youth</h3>
                <p className="mt-1 text-sm text-ink-soft">Fund supplies, transit and pitch awards.</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">
                <IconArrow />
                <span className="sr-only">Donate</span>
              </span>
            </Link>
          </div>
        </div>
      </section>


      <Footer />
    </>
  );
}

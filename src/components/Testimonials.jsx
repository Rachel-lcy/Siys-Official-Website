import Image from "next/image";
import cohortImage from "@/assets/program/plan.webp";
import { SectionTitle } from "./Shared";
import { ReviewText } from "./ReviewText";

// TODO: confirm the current rating, review count and Google link with SIYS before launch.
const rating = { score: "4.9", count: 35, url: null }; // put the Google reviews link in url

// Real reviews from the SIYS website. Names are left out to protect privacy, as on the original site.
const featured = {
  text: "This program taught me so many valuable lessons. They genuinely encouraged every single student in our class to chase their dream and showed us the steps to plan and prepare the tools we need. I learned how to step out of my comfort zone and that you have to make good choices and sacrifices for your dream. I went from animation only being a thought in my head to achieving it six months later. Dreams don't have to be dreams. I also want to give a shoutout to PMAST for teaching me how to confront situations in healthier ways, plus conversational skills and how to speak in front of people. As a shy, introverted person, that was a huge help.",
  role: "5-week program graduate",
  outcome: "Turned an animation dream into reality within six months",
  source: "Google review",
};

const notes = [
  {
    text: "SIYS definitely gave me the footing and confidence to actually feel like I could start my own business. I knew I wanted to explore it but wasn't sure how or where to start, and SIYS was perfect for that. We had guests from all around Calgary's entrepreneurial world who taught us about setting up a business, getting an online following, and exploring our ideas and brand. Whenever a problem arose and we were struggling, we were reminded that struggle is our success. I still feel supported by SIYS even after finishing the program!",
    role: "Program graduate",
    source: "Google review",
    tape: "bg-lilac-deep/80",
    tilt: "-rotate-1",
    wide: true,
  },
  {
    text: "I visited SIYS with my daughter, who is about to finish high school and was unsure about what she wanted to study at university. After an hour of working closely with the founder, she was able to identify what she truly enjoys in life and the major she wants to pursue. He helped her see how her interests and favourite school subjects align with her chosen field of study. If your teenager is uncertain about their future, I highly recommend reaching out to SIYS.",
    role: "Parent",
    source: "Google review",
    tape: "bg-sky",
    tilt: "rotate-1",
  },
  {
    text: "We volunteered at SIYS and we really liked it. We had a lot of fun volunteering! SIYS is a great non-profit organisation which is doing really important work!",
    role: "Volunteers",
    tape: "bg-peach",
    tilt: "-rotate-2",
  },
];

function Stars({ className = "h-4 w-4" }) {
  return (
    <span className="flex gap-0.5 text-purple" aria-label="5 out of 5 stars" role="img">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6z" />
        </svg>
      ))}
    </span>
  );
}

function SourceBadge({ source }) {
  if (!source) return null;
  return (
    <span className="rounded-full border border-ink/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
      {source}
    </span>
  );
}

export function Testimonials() {
  const RatingTag = rating.url ? "a" : "div";

  return (
    <section id="stories" className="reveal mx-3 mt-3 overflow-hidden rounded-[28px] bg-paper px-6 py-16 md:mx-6 md:px-10">
      {/* Header with rating */}
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-purple-deep">In their own words</p>
          <SectionTitle bold="Join our" italic="community" />
        </div>
        <RatingTag
          {...(rating.url ? { href: rating.url, target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-[0_16px_30px_-24px_rgba(35,18,18,0.6)] transition-transform hover:-translate-y-0.5"
        >
          <span className="text-4xl font-black tracking-tighter">{rating.score}</span>
          <span>
            <Stars />
            <span className="mt-1 block text-sm text-ink-soft">
              {rating.count} Google reviews{rating.url && <span aria-hidden="true"> ↗</span>}
            </span>
          </span>
        </RatingTag>
      </div>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        {/* Featured story: photo with the review card layered on top */}
        <figure className="relative rounded-[28px] bg-purple p-5 pb-6 md:p-8">
          <div className="relative w-[82%] -rotate-3 overflow-hidden rounded-[20px] border-4 border-white shadow-lg sm:w-[62%]">
            <Image
              src={cohortImage}
              alt="A SIYS cohort together at a program session"
              placeholder="blur"
              sizes="(min-width: 1024px) 26vw, 62vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold">
              SIYS cohort
            </span>
          </div>

          <div className="relative z-10 -mt-8 ml-auto w-[94%] rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-28px_rgba(35,18,18,0.7)] sm:-mt-20 sm:w-[82%] md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Stars />
              <SourceBadge source={featured.source} />
            </div>
            <blockquote className="mt-4">
              <ReviewText text={featured.text} className="text-[15px] leading-relaxed" />
            </blockquote>
            <p className="mt-5 rounded-2xl bg-spark px-4 py-3 text-sm font-bold">
              Outcome: {featured.outcome}
            </p>
            <figcaption className="mt-4 font-hand text-2xl text-purple-deep">— {featured.role}</figcaption>
          </div>
        </figure>

        {/* Notes wall: swipe on phones, grid on larger screens */}
        <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 pt-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8 sm:overflow-visible sm:px-0 sm:pb-0">
          {notes.map((n) => (
            <li
              key={n.role}
              className={`relative w-[84%] shrink-0 snap-center rounded-2xl bg-white p-6 pt-8 shadow-[0_18px_36px_-26px_rgba(35,18,18,0.65)] transition duration-300 hover:-translate-y-1 hover:rotate-0 sm:w-auto ${n.tilt} ${n.wide ? "sm:col-span-2" : ""}`}
            >
              {/* Tape strip */}
              <span aria-hidden="true" className={`absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-sm ${n.tape}`} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Stars className="h-3.5 w-3.5" />
                <SourceBadge source={n.source} />
              </div>
              <blockquote className="mt-3">
                <ReviewText text={n.text} className="text-[15px] leading-relaxed text-ink" />
              </blockquote>
              <p className="mt-4 font-hand text-2xl text-purple-deep">— {n.role}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-10 text-center text-sm text-ink-soft">
        Names are withheld to protect everyone&rsquo;s privacy.
      </p>
    </section>
  );
}

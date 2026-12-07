import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, Nav } from "./Shared";
import { StickyNav } from "./StickyNav";
import { NEXT_COHORT, cohortStartLabel } from "@/lib/program";
import { IconArrow } from "./Icons";
import highFiveImage from "@/assets/photos/mentor-high-five.webp";
import groupImage from "@/assets/photos/youth-group.webp";
import dreamImage from "@/assets/program/dream.webp";
import planImage from "@/assets/program/plan.webp";
import buildImage from "@/assets/program/build.webp";

// Impact numbers (650+, 450+, 45+, 98%) live in the impact section right below the hero.
const RATING = "4.9"; // Google rating: confirm with SIYS

export function Hero() {
  return (
    <div className="relative mx-3 mt-3 overflow-hidden rounded-[28px] bg-paper md:mx-6 md:mt-6">
      {/* Soft background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-lilac/70" />
        <div className="absolute -bottom-24 left-[38%] hidden h-56 w-56 rounded-full bg-spark/25 blur-2xl lg:block" />
      </div>

      <div className="relative">
        <Nav />
        <StickyNav links={NAV_LINKS} />

        <section className="grid items-center gap-12 px-6 pb-12 pt-8 md:px-10 md:pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-12">
          {/* Left: what SIYS is, in 3 seconds */}
          <div>
            <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-ink px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-spark" /> Free
              <span className="text-white/40">·</span> Youth 14 to 25
              <span className="text-white/40">·</span> Alberta
            </p>

            <h1 className="mt-6 text-[3.2rem] sm:text-7xl lg:text-[4.4rem] xl:text-[5.2rem]">
              <span className="headline block">Your struggle</span>{" "}
              <span className="headline-italic block text-purple">
                builds your <span className="marker">future</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              A <strong className="font-bold text-ink">free entrepreneurship program</strong> for BIPOC, newcomer and
              underserved youth. Turn your idea into a real pitch in 5 weeks, with a mentor beside you the whole way.
            </p>

            {/* Next cohort: a real date gives people a reason to act now instead of "later" */}
            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              </span>
              <span>
                Applications open · <b>{NEXT_COHORT.name} starts {cohortStartLabel()}</b>
              </span>
            </p>

            {/* One main action, one low-pressure option for people who aren't ready yet */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/apply"
                className="inline-flex items-center gap-3 rounded-full bg-spark px-8 py-4 text-base font-bold text-ink shadow-[0_14px_30px_-14px_rgba(255,200,61,0.9)] transition-colors hover:bg-ink hover:text-white"
              >
                Apply free <IconArrow />
              </Link>
              <Link
                href="/#program"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-4 text-base font-medium hover:border-ink"
              >
                See how it works <span aria-hidden="true">↓</span>
              </Link>
            </div>

            {/* Reassurance right under the buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-3">
                <div className="flex">
                  {[dreamImage, planImage, buildImage].map((img, i) => (
                    <Image
                      key={i}
                      src={img}
                      alt=""
                      width={36}
                      height={36}
                      className="-ml-2.5 h-9 w-9 rounded-full border-2 border-paper object-cover first:ml-0"
                    />
                  ))}
                </div>
                <p className="text-sm leading-tight">
                  <span className="font-bold">650+ youth</span> have started here
                </p>
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
                <li>✓ No experience needed</li>
                <li>✓ 2-minute application</li>
              </ul>
            </div>

            <p className="mt-6 text-sm text-ink-soft">
              Want to mentor, volunteer or donate?{" "}
              <Link href="/#get-involved" className="font-medium text-ink underline underline-offset-4 hover:text-purple-deep">
                Get involved
              </Link>
            </p>
          </div>

          {/* Right: real photo mosaic with floating proof cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <figure className="relative col-span-2 overflow-hidden rounded-[28px] bg-ink">
              <Image
                src={highFiveImage}
                alt="SIYS founder Moose Abdel high-fiving a young participant at a SIYS event"
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-[50%_35%]"
              />
              <span className="absolute bottom-4 left-4 -rotate-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-lg">
                <span className="mr-1.5 inline-grid h-5 w-5 place-items-center rounded-full bg-lime align-middle">✓</span>
                Mentor matched
              </span>
            </figure>

            {/* Format card: how youth can take the program (from the SIYS application form) */}
            <div className="flex flex-col justify-between gap-4 rounded-[28px] bg-purple p-5 text-white sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">Pick your format</p>
              <ul className="space-y-3">
                <li>
                  <p className="headline-italic text-2xl leading-none sm:text-3xl">5 weeks</p>
                  <p className="mt-1 text-sm text-white/85">1 session a week</p>
                </li>
                <li className="border-t border-white/20 pt-3">
                  <p className="headline-italic text-2xl leading-none sm:text-3xl">5 days</p>
                  <p className="mt-1 text-sm text-white/85">Intensive, 1 hour a day</p>
                </li>
              </ul>
              <p className="text-sm font-bold">
                <span className="text-spark">✓</span> 100% tuition-free
              </p>
            </div>

            {/* Rating card over the group photo */}
            <figure className="relative min-h-44 overflow-hidden rounded-[28px] bg-ink">
              <Image
                src={groupImage}
                alt="A large group of SIYS youth with the founder at a program event"
                placeholder="blur"
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <figcaption className="absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-2xl bg-white px-2.5 py-2 sm:inset-x-3 sm:bottom-3 sm:gap-3 sm:px-3 sm:py-2.5">
                <span className="text-2xl font-black tracking-tighter">{RATING}</span>
                <span className="leading-tight">
                  <span className="block text-xs text-[#d99a00] sm:text-sm" aria-label="5 out of 5 stars">★★★★★</span>
                  <span className="block text-[11px] text-ink-soft">Google reviews</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
    </div>
  );
}

import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import siysIcon from "@/assets/brand/siys-icon.png";
import { SectionTitle } from "./Shared";

// Founder photo (used with permission). If the file is missing, a branded card is shown instead.
const FOUNDER_PHOTO = "/founder/founder.webp";

// The story's three turning points, shown as a small path (not numbered, so it doesn't clash with Dream/Plan/Build)
const path3 = ["The court", "The rock", "The diamond"];

function hasFile(publicPath) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

export function FounderStory() {
  const hasPhoto = hasFile(FOUNDER_PHOTO);

  return (
    <section
      id="our-story"
      className="reveal mx-3 mt-3 rounded-[28px] bg-white px-6 pb-16 pt-6 md:mx-6 md:px-10 md:pb-20 md:pt-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16 xl:grid-cols-[minmax(0,26rem)_1fr]">
        {/* Portrait, styled like the hero photo */}
        <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border-4 border-white bg-ink shadow-[0_30px_60px_-30px_rgba(35,18,18,0.5)] ring-1 ring-black/5">
            {hasPhoto ? (
              <Image
                src={FOUNDER_PHOTO}
                alt="Portrait of Musap “Moose” Abdel, founder of SIYS"
                fill
                sizes="(min-width: 1024px) 416px, 384px"
                className="object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <Image src={siysIcon} alt="" className="h-28 w-28 object-contain" />
              </div>
            )}
            {/* Name over a dark fade at the bottom of the photo */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/90 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white md:p-6">
              <span>
                <span className="block text-lg font-black md:text-xl">Musap &ldquo;Moose&rdquo; Abdel</span>
                <span className="block text-sm text-white/80">Founder, Struggle Is Your Success</span>
              </span>
              <Image src={siysIcon} alt="" className="h-9 w-9 shrink-0 object-contain" />
            </figcaption>
          </div>
          {/* Tilted chip, same as the hero */}
          <span className="absolute right-3 top-6 rotate-3 rounded-2xl bg-purple px-3 py-2 text-xs font-bold text-white lg:-right-4">
            Struggle is my success
          </span>
        </figure>

        {/* Story */}
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-purple-deep">Our story</p>
          <SectionTitle bold="From pressure" italic="to purpose" />

          {/* Court → Rock → Diamond */}
          <ol className="mt-8 flex flex-wrap items-center gap-2 text-sm font-bold">
            {path3.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span
                  className={`rounded-full px-4 py-1.5 ${
                    i === path3.length - 1 ? "bg-purple text-white" : "bg-mist text-ink"
                  }`}
                >
                  {step}
                </span>
                {i < path3.length - 1 && (
                  <span aria-hidden="true" className="text-ink/30">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-ink-soft">
            <p>
              SIYS wasn&rsquo;t born in comfort. It started on a basketball court under the lights, where a young Moose
              shouted the words that became a movement:{" "}
              <strong className="font-bold text-ink">&ldquo;Struggle is my success.&rdquo;</strong>
            </p>
            <p>
              Everywhere he went, he saw the same spark in young people: resilience born from necessity. One day he
              picked up a small black rock, jagged and unpolished, yet full of potential. Under immense pressure, rocks
              become diamonds.
            </p>
          </div>

          {/* Quote card, same rounded style as the rest of the site */}
          <figure className="mt-8 flex gap-5 rounded-[24px] bg-mist p-6 md:p-7">
            <Image src={siysIcon} alt="" className="h-10 w-10 shrink-0 object-contain max-sm:hidden" />
            <div>
              <blockquote className="text-lg font-black leading-snug md:text-xl">
                Pressure creates purpose. Struggle shapes success. And the diamond within you is formed in the fire.
              </blockquote>
              <figcaption className="mt-2 text-sm text-ink-soft">Moose Abdel</figcaption>
            </div>
          </figure>

          <a
            href="#watch"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-6 text-sm font-bold text-white transition-colors hover:bg-purple-deep"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" className="ml-0.5">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
              </svg>
            </span>
            Watch the SIYS story
          </a>
        </div>
      </div>
    </section>
  );
}
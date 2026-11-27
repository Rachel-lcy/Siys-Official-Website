import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import siysIcon from "@/assets/brand/siys-icon.png";

// Founder photo (used with permission). If the file is missing, a branded card is shown instead.
const FOUNDER_PHOTO = "/founder/founder.webp";

// The story told in three short chapters
const chapters = [
  {
    title: "The court",
    text: "Under the lights of a basketball court, a young Musap “Moose” Abdel shouted the words that became a movement: “Struggle is my success.”",
  },
  {
    title: "The rock",
    text: "Everywhere he went, he saw the same spark in young people: resilience born from necessity. One day he picked up a small black rock, jagged and unpolished, yet full of potential.",
  },
  {
    title: "The diamond",
    text: "Under immense pressure, rocks become diamonds. SIYS exists so young people can find the diamond within themselves.",
  },
];

const marqueeWords = ["Struggle is my success", "Pressure creates purpose", "Struggle shapes success", "Formed in the fire"];

function hasFile(publicPath) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

export function FounderStory() {
  const hasPhoto = hasFile(FOUNDER_PHOTO);

  return (
    <section
      id="our-story"
      aria-labelledby="our-story-title"
      className="reveal relative mx-3 mt-3 overflow-hidden rounded-[28px] bg-paper md:mx-6"
    >
      <div className="px-6 pt-16 md:px-10 md:pt-20">
        {/* Masthead */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-8">
          <h2 id="our-story-title" className="text-5xl sm:text-6xl lg:text-[5.5rem]">
            <span className="headline block">From pressure</span>{" "}
            <span className="headline-italic block text-purple">to purpose</span>
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">
            Our story <span className="mx-2 text-ink/30">/</span> Calgary, Alberta
          </p>
        </div>

        <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          {/* Portrait */}
          <figure className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink max-lg:mx-auto max-lg:max-w-md">
              {hasPhoto ? (
                <Image
                  src={FOUNDER_PHOTO}
                  alt="Portrait of Musap “Moose” Abdel, founder of SIYS"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover object-top grayscale"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <Image src={siysIcon} alt="" className="h-28 w-28 object-contain" />
                </div>
              )}
              {/* Fade into the caption */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/85 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <span>
                  <span className="block text-xl font-black">Musap &ldquo;Moose&rdquo; Abdel</span>
                  <span className="block text-sm text-white/75">Founder, Struggle Is Your Success</span>
                </span>
                <Image src={siysIcon} alt="" className="h-10 w-10 shrink-0 object-contain" />
              </figcaption>
            </div>
          </figure>

          {/* Chapters and quote */}
          <div className="flex flex-col lg:col-span-7">
            <ol className="divide-y divide-ink/15 border-y border-ink/15">
              {chapters.map((c, i) => (
                <li key={c.title} className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 py-6 sm:grid-cols-[4.5rem_10rem_1fr]">
                  <span className="text-4xl font-black leading-none tracking-tighter text-ink/15 transition-colors duration-300 group-hover:text-purple sm:row-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="headline-italic self-start pt-1 text-2xl">{c.title}</h3>
                  <p className="col-span-2 leading-relaxed text-ink-soft sm:col-span-1">{c.text}</p>
                </li>
              ))}
            </ol>

            <blockquote className="relative mt-10 lg:mt-auto lg:pt-10">
              <span aria-hidden="true" className="absolute -left-1 -top-9 font-serif text-8xl leading-none text-purple/25 lg:top-2">
                &ldquo;
              </span>
              <p className="relative text-2xl font-black leading-snug tracking-tight md:text-3xl">
                Pressure creates purpose. Struggle shapes success.{" "}
                <span className="headline-italic font-light text-purple">And the diamond within you is formed in the fire.</span>
              </p>
              <footer className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <cite className="text-sm font-bold not-italic text-ink-soft">Moose Abdel, founder</cite>
                <a
                  href="#watch"
                  className="group/btn inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-6 text-sm font-bold text-white transition-colors hover:bg-purple-deep"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink transition-transform group-hover/btn:scale-110">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" className="ml-0.5">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
                    </svg>
                  </span>
                  Watch the SIYS story
                </a>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>

      {/* Scrolling motto band */}
      <div aria-hidden="true" className="overflow-hidden bg-purple py-4 text-white">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...marqueeWords, ...marqueeWords].map((w, i) => (
                <span key={i} className="flex items-center">
                  <span className={`px-6 text-2xl md:text-3xl ${i % 2 ? "headline-italic" : "headline"}`}>{w}</span>
                  <span className="text-lg text-white/60">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
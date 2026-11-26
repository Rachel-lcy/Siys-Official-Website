import fs from "node:fs";
import path from "node:path";
import { SectionTitle } from "./Shared";
import { VideoCard } from "./VideoCard";

// Videos shown in the "SIYS in the spotlight" section.
// YouTube videos only need their ID (the part after "v=" in the YouTube link).
// poster is optional. Without it, YouTube's own thumbnail is used.
// Video files go in public/videos/. A video whose file is missing is hidden automatically.
const videos = [
  {
    source: "Global News Calgary",
    title: "SIYS on Global News Calgary",
    description: "Global News Calgary visits a SIYS session and shares how youth are turning struggle into entrepreneurial success.",
    src: "/videos/global-news.mp4",
    poster: "/videos/global-news-poster.jpg",
    duration: "1:08",
  },
  {
    source: "SIYS on YouTube",
    title: "The Impact of SIYS: Changing Lives and Building Dreams",
    description: "Hear from SIYS youth, mentors and partners about the journey from pressure to purpose.",
    // From https://www.youtube.com/watch?v=sOvA5YOrtGw
    youtubeId: "sOvA5YOrtGw",
    poster: "/videos/siys-impact-poster.jpg",
    posterFit: "contain", // square artwork: show it whole, with a blurred fill on the sides
  },
];

function fileExists(publicPath) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

export function VideoSection() {
  const ready = videos
    .filter((v) => v.youtubeId || (v.src && fileExists(v.src)))
    .map((v) => ({ ...v, poster: v.poster && fileExists(v.poster) ? v.poster : null }));

  if (!ready.length) return null;

  return (
    <section id="watch" className="reveal mx-3 mt-3 rounded-[28px] bg-white px-6 py-16 md:mx-6 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle bold="SIYS in the" italic="spotlight" />
        <p className="max-w-sm leading-relaxed text-ink-soft">See the movement in action, from the classroom to the evening news.</p>
      </div>
      <div className={`mt-12 grid gap-4 md:gap-6 ${ready.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
        {ready.map((v) => (
          <VideoCard key={v.title} video={v} />
        ))}
      </div>
    </section>
  );
}

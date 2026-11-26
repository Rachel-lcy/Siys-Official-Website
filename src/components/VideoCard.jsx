"use client";

import { useState } from "react";

// A video that only loads when the visitor presses play, so the page stays fast.
// Supports a YouTube video (youtubeId) or a video file in /public (src).
export function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const poster = video.poster || (video.youtubeId ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg` : null);

  return (
    <article className="lift flex flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-black/5">
      <div className="relative aspect-video overflow-hidden bg-ink">
        {playing ? (
          video.youtubeId ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video className="absolute inset-0 h-full w-full" src={video.src} poster={poster || undefined} controls autoPlay playsInline />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 grid place-items-center"
            aria-label={`Play video: ${video.title}`}
          >
            {poster && !posterFailed && video.posterFit === "contain" && (
              // Whole image in the middle, a blurred copy filling the sides
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={poster}
                  alt=""
                  loading="lazy"
                  onError={() => setPosterFailed(true)}
                  className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </>
            )}
            {poster && !posterFailed && video.posterFit !== "contain" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                loading="lazy"
                onError={() => setPosterFailed(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            {(!poster || posterFailed) && video.src && (
              // No poster image: show a frame from the video itself (1 second in)
              <video
                src={`${video.src}#t=1`}
                preload="metadata"
                muted
                playsInline
                aria-hidden="true"
                tabIndex={-1}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            {video.duration && (
              <span className="absolute bottom-4 right-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-white">
                {video.duration}
              </span>
            )}
          </button>
        )}
      </div>

      <div className="space-y-3 p-6">
        <span className="inline-block rounded-full border border-purple/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-deep">
          {video.source}
        </span>
        <h3 className="text-2xl font-black leading-tight">{video.title}</h3>
        <p className="text-sm leading-relaxed text-ink-soft">{video.description}</p>
      </div>
    </article>
  );
}

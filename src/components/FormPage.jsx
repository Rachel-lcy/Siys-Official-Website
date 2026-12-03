import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Shared";

// image (optional): a static photo import. With a photo the panel turns dark with white text.
// proof (optional): { photo, caption, stats: [{ value, label }] } shows an inset photo card with impact numbers.
export function FormPage({ bold, italic, intro, points, caps = false, steps, image, proof, children }) {
  const dark = Boolean(image);
  return (
    <div className="m-3 rounded-[28px] bg-mist md:m-6">
      <Nav divider={false} />
      <div className="grid gap-3 px-3 pb-3 lg:grid-cols-[1fr_1.2fr] md:px-6 md:pb-6">
        <section
          className={`relative isolate flex flex-col gap-10 overflow-hidden rounded-[28px] p-8 md:p-12 ${
            dark ? "bg-ink text-white" : "bg-lilac"
          }`}
        >
          {dark && (
            <>
              <Image
                src={image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="-z-20 object-cover object-[center_30%]"
              />
              {/* Dark wash so the white text stays readable over the photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(35_18_18/0.8)_0%,rgb(35_18_18/0.7)_40%,rgb(35_18_18/0.92)_75%)]"
              />
            </>
          )}

          <div className="relative space-y-6">
            <Link
              href="/"
              className={`inline-flex items-center gap-1 text-sm ${dark ? "text-white/70 hover:text-white" : "text-ink/60 hover:text-ink"}`}
            >
              <span aria-hidden="true">←</span> Back to home
            </Link>
            <h1 className="text-5xl md:text-6xl">
              <span className="headline block">{bold}</span>
              <span className={`headline-italic block ${dark ? "text-spark" : ""}`}>{italic}</span>
            </h1>
            <p className={`max-w-md leading-relaxed ${dark ? "text-white/90" : ""}`}>{intro}</p>
            <ul className="flex flex-wrap gap-2">
              {points.map((p) => (
                <li
                  key={p}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${
                    dark ? "border-white/25 bg-white/10 backdrop-blur-md" : "border-white bg-white/70"
                  } ${caps ? "font-bold uppercase tracking-wide" : "font-medium"}`}
                >
                  <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dark ? "bg-spark" : "bg-purple"}`} />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {proof && (
            <figure className="relative mt-auto overflow-hidden rounded-[22px] bg-white shadow-[0_12px_40px_-20px_rgb(74_31_224/0.45)]">
              <div className="relative aspect-[2/1]">
                <Image
                  src={proof.photo}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-center"
                />
                <figcaption className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                  {proof.caption}
                </figcaption>
              </div>
              <dl className="grid grid-cols-3 divide-x divide-black/10 px-2 py-5">
                {proof.stats.map((s) => (
                  <div key={s.label} className="px-3 text-center">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="headline text-3xl text-purple md:text-4xl">{s.value}</dd>
                    <dd className="mt-1 text-xs leading-snug text-ink-soft">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </figure>
          )}

          {steps && (
            <div className="relative mt-auto">
              <p className={`text-xs font-bold uppercase tracking-wider ${dark ? "text-spark" : "text-purple"}`}>
                What happens next
              </p>
              <ol className="mt-5">
                {steps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                    {/* Thin line joining each step to the next */}
                    {i < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-4 top-9 bottom-1 w-px -translate-x-1/2 ${dark ? "bg-white/30" : "bg-purple/25"}`}
                      />
                    )}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-purple text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="pt-1">
                      <p className="font-bold leading-tight">{step.title}</p>
                      <p className={`mt-1 text-sm ${dark ? "text-white/75" : "text-ink/70"}`}>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
        <section className="rounded-[28px] bg-white p-6 md:p-10">{children}</section>
      </div>
    </div>
  );
}

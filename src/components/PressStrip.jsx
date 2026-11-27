import fs from "node:fs";
import path from "node:path";

// Media that has covered SIYS. Only add real coverage.
// Put a logo file in public/press (for example global-news.png); until then the name is shown as text.
const press = [
  {
    name: "Global News Calgary",
    logo: "/press/GlobalNews.svg",
    href: "#watch",
  },
  {
    name: "Youtube Channel",
    logo: "/press/Youtube.webp",
    href: "#watch",
  },
];

function hasFile(publicPath) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

export function PressStrip() {
  const items = press.map((p) => ({ ...p, logo: p.logo && hasFile(p.logo) ? p.logo : null }));
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Media coverage"
      className="mx-3 mt-4 rounded-[28px] bg-white px-6 py-6 md:mx-6 md:px-10"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
        <p className="flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-widest text-ink-soft">
          <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
          As seen on
        </p>

        <ul className="flex flex-1 flex-wrap items-center gap-x-10 gap-y-4">
          {items.map((p) => (
            <li key={p.name}>
              <a href={p.href} className="group flex items-center gap-3" aria-label={`${p.name}: watch the feature`}>
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.logo}
                    alt=""
                    className="h-10 w-auto opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                ) : (
                  <span className="text-xl font-black tracking-tight text-ink/70 transition-colors group-hover:text-ink">
                    {p.name}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#watch"
          className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-ink/15 py-1.5 pl-1.5 pr-5 text-sm font-bold transition-colors hover:border-ink md:self-auto"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-purple text-white transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" className="ml-0.5">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
            </svg>
          </span>
          Watch the feature
        </a>
      </div>
    </section>
  );
}
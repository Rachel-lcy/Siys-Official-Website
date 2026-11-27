import Image from "next/image";
import siysIcon from "@/assets/brand/siys-icon.png";

// The two organizations that help deliver SIYS programs.
// TODO: confirm every link with SIYS before launch.
const deliveryPartners = [
  {
    id: "P/01",
    name: "PMAST",
    fullName: "Peer Mediation and Skills Training",
    logo: "/partners/pmast.png",
    focus: "Conflict management & communication",
    meta: ["Calgary charity", "Since 1999"],
    body: [
      "PMAST has helped youth and communities manage conflict peacefully since 1999, building safety, respect and emotional well-being.",
      "Together we pair entrepreneurship with conflict management and communication training, so youth build their dreams and the everyday skills to protect them.",
    ],
    points: [
      "Conflict management & healthy communication",
      "Confidence speaking with people and in front of crowds",
      "Youth Legacy mentorship and family support",
    ],
    quote: {
      text: "PMAST taught me conversational skills and how to speak in front of people. As a shy, introverted person, that was a huge help.",
      by: "SIYS graduate",
    },
    links: [
      { label: "Visit PMAST", href: "https://pmast.org" },
      { label: "Youth Legacy", href: "https://pmast.org" },
    ],
    // Full class names so Tailwind can find them
    style: {
      border: "from-cyan/70",
      text: "text-cyan",
      dot: "bg-cyan",
      button: "bg-cyan text-ink hover:bg-white",
      glow: "group-hover:shadow-[0_0_60px_-15px_rgba(41,211,252,0.55)]",
    },
  },
  {
    id: "P/02",
    name: "Momentum",
    fullName: "Momentum",
    logo: "/partners/momentum.png",
    focus: "Financial literacy & economic inclusion",
    meta: ["Calgary nonprofit", "Reducing poverty"],
    body: [
      "Momentum reduces poverty by combining financial literacy, entrepreneurship and skills training, helping people manage money, start businesses and build careers.",
      "In Dream It, Plan It, Build It, youth learn to Save, Plan, Build through courses delivered by Momentum, and together with the Women's Centre of Calgary we run the Women's Centre Cohort.",
    ],
    points: [
      "Save, Plan, Build financial literacy in Dream It, Plan It, Build It",
      "Matched Savings and Self-Employment pathways",
      "Partner on the Women's Centre Cohort",
    ],
    links: [
      { label: "Visit Momentum", href: "https://momentum.org" },
      { label: "Women's Centre Cohort", href: "https://www.womenscentrecalgary.org" },
    ],
    style: {
      border: "from-lime",
      text: "text-lime",
      dot: "bg-lime",
      button: "bg-lime text-ink hover:bg-white",
      glow: "group-hover:shadow-[0_0_60px_-15px_rgba(229,242,197,0.45)]",
    },
  },
];

function PartnerCard({ p }) {
  return (
    <article
      className={`group relative rounded-[24px] bg-gradient-to-b ${p.style.border} via-white/10 to-white/5 p-px transition duration-500 hover:-translate-y-1 ${p.style.glow}`}
    >
      <div className="flex h-full flex-col rounded-[23px] bg-[#1b0f0f] p-6 md:p-8">
        {/* Top row: logo and index */}
        <div className="flex items-start justify-between gap-4">
          <div className="grid h-16 place-items-center rounded-2xl bg-white px-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.logo} alt={p.fullName} className="h-10 w-auto max-w-40 object-contain" />
          </div>
          <span className="font-mono text-xs tracking-widest text-white/40">{p.id}</span>
        </div>

        <p className={`mt-7 font-mono text-xs uppercase tracking-[0.2em] ${p.style.text}`}>{p.focus}</p>
        <h3 className="mt-2 text-3xl font-black uppercase leading-none tracking-tight">{p.name}</h3>

        {/* Spec strip */}
        <dl className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-white/60">
          {p.meta.map((m) => (
            <dd key={m} className="rounded-full border border-white/15 px-3 py-1">
              {m}
            </dd>
          ))}
        </dl>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-white/70">
          {p.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>

        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-sm font-medium text-white">
              <span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 rotate-45 ${p.style.dot}`} />
              {pt}
            </li>
          ))}
        </ul>

        {p.quote && (
          <figure className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <blockquote className="text-base italic leading-relaxed text-white">&ldquo;{p.quote.text}&rdquo;</blockquote>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-widest text-white/50">
              {p.quote.by}
            </figcaption>
          </figure>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          {p.links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                i === 0 ? p.style.button : "border border-white/25 text-white hover:border-white hover:bg-white/10"
              }`}
            >
              {l.label} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function DeliveryPartners() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-ink px-5 py-12 text-white md:px-10 md:py-16">
      {/* Background: dot grid and soft glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div aria-hidden="true" className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple/40 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-cyan/15 blur-3xl" />

      <div className="relative">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              Program delivery partners
            </p>
            <h2 className="mt-4 text-5xl md:text-6xl">
              <span className="headline block">Stronger</span>
              <span className="headline-italic block">together</span>
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-white/70">
              Two Calgary organizations that share our belief in turning struggle into success help us deliver programs
              that build the whole young person.
            </p>
          </div>

          {/* Network readout */}
          <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] font-mono">
            {[
              ["02", "Partners"],
              ["01", "Mission"],
              ["YYC", "Calgary"],
            ].map(([n, l]) => (
              <div key={l} className="px-5 py-4 text-center">
                <dt className="text-[10px] uppercase tracking-widest text-white/50">{l}</dt>
                <dd className="mt-1 text-2xl font-bold">{n}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Cards with the SIYS hub between them */}
        <div className="relative mt-12 grid gap-5 lg:grid-cols-2 lg:gap-16">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-28 z-10 hidden -translate-x-1/2 items-center lg:flex">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-cyan" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white ring-4 ring-ink">
              <span className="absolute inset-0 rounded-full ring-1 ring-purple/60 motion-safe:animate-ping" />
              <Image src={siysIcon} alt="" className="h-8 w-8 object-contain" />
            </span>
            <span className="h-px w-10 bg-gradient-to-r from-lime to-transparent" />
          </div>

          {deliveryPartners.map((p) => (
            <PartnerCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
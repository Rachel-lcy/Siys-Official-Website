import Link from "next/link";
import { Nav, Squiggle } from "@/components/Shared";

export function FormPage({ bold, italic, intro, points, children }) {
  return (
    <div className="m-3 rounded-[28px] bg-mist md:m-6">
      <Nav />
      <div className="grid gap-3 px-3 pb-3 lg:grid-cols-[1fr_1.2fr] md:px-6 md:pb-6">
        <section className="relative overflow-hidden rounded-[28px] bg-lilac p-8 md:p-12">
          <Squiggle className="pointer-events-none absolute inset-x-0 bottom-6 h-48 w-full text-lilac-deep" />
          <div className="relative space-y-6">
            <h1 className="text-5xl md:text-6xl">
              <span className="headline block">{bold}</span>
              <span className="headline-italic block">{italic}</span>
            </h1>
            <p className="max-w-md leading-relaxed">{intro}</p>
            <ul className="space-y-2 text-sm">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" />
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/" className="inline-block text-sm underline underline-offset-4">
              Back to home
            </Link>
          </div>
        </section>
        <section className="rounded-[28px] bg-white p-6 md:p-10">{children}</section>
      </div>
    </div>
  );
}

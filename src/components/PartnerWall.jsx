import fs from "node:fs";
import path from "node:path";
import { partners } from "@/lib/partners";
import { PartnerGrid } from "./PartnerGrid";

const extensions = ["svg", "png", "webp", "jpg"];

// Runs when the site is built: finds which partners already have a logo file in public/partners.
function findLogo(slug) {
  for (const ext of extensions) {
    const file = path.join(process.cwd(), "public", "partners", `${slug}.${ext}`);
    if (fs.existsSync(file)) return `/partners/${slug}.${ext}`;
  }
  return null;
}

export function PartnerWall() {
  const items = partners.map((p) => ({ ...p, logo: findLogo(p.slug) }));
  // Partners with a logo come first, so the visible part of the wall is all logos.
  items.sort((a, b) => Number(Boolean(b.logo)) - Number(Boolean(a.logo)));
  return <PartnerGrid items={items} />;
}

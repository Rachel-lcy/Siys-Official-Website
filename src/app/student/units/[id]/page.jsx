import { notFound } from "next/navigation";
import { getUnit, units } from "@/lib/units";
import { UnitView } from "./UnitView";

export function generateStaticParams() {
  return units.map((u) => ({ id: u.id }));
}

export default async function UnitPage({ params }) {
  const { id } = await params;
  const unit = getUnit(id);
  if (!unit) notFound();
  return <UnitView unit={unit} />;
}

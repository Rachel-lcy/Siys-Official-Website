"use client";

import { StatusPill } from "@/components/ui";
import { formatDate, updateStore, useStore } from "@/lib/store";

export default function VolunteersPage() {
  const data = useStore();

  function approve(id) {
    updateStore((d) => {
      const v = d.volunteers.find((x) => x.id === id);
      if (v) v.status = "approved";
    });
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-ink-soft">{data.volunteers.length} total</p>
        <h1 className="mt-1 text-4xl md:text-5xl"><span className="headline">Volunteers</span></h1>
      </header>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {data.volunteers.map((v) => (
          <article key={v.id} className="flex flex-col gap-4 rounded-[24px] bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{v.name}</h2>
                <p className="text-xs text-ink-soft">{v.email}</p>
              </div>
              <StatusPill status={v.status} />
            </div>
            <dl className="space-y-1 text-sm">
              <div><dt className="inline text-ink-soft">Role: </dt><dd className="inline">{v.role}</dd></div>
              <div><dt className="inline text-ink-soft">Experience: </dt><dd className="inline">{v.expertise}</dd></div>
              <div><dt className="inline text-ink-soft">Availability: </dt><dd className="inline">{v.availability || "Not given"}</dd></div>
              <div><dt className="inline text-ink-soft">Signed up: </dt><dd className="inline">{formatDate(v.submitted)}</dd></div>
            </dl>
            {v.status === "new" && (
              <button type="button" onClick={() => approve(v.id)} className="mt-auto self-start rounded-full bg-ink px-5 py-2 text-sm font-medium text-white">
                Approve
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

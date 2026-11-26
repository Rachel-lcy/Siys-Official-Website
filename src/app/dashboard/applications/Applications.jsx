"use client";

import { useState } from "react";
import { StatusPill, inputClass } from "@/components/ui";
import { formatDate, updateStore, useStore } from "@/lib/store";

const filters = ["all", "new", "reviewing", "accepted", "declined"];

function toCsv(rows) {
  const cols = ["name", "email", "phone", "age", "city", "program", "heard", "reason", "guardian", "status", "submitted"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

function download(rows) {
  const blob = new Blob([toCsv(rows)], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "siys-applications.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export function Applications() {
  const data = useStore();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const q = query.trim().toLowerCase();
  const rows = data.applications.filter(
    (a) => (filter === "all" || a.status === filter) && (!q || `${a.name} ${a.email} ${a.city}`.toLowerCase().includes(q)),
  );
  const selected = data.applications.find((a) => a.id === selectedId);

  function setStatus(id, status) {
    updateStore((d) => {
      const app = d.applications.find((a) => a.id === id);
      if (app) app.status = status;
    });
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-ink-soft">{data.applications.length} total</p>
          <h1 className="mt-1 text-4xl md:text-5xl"><span className="headline">Applications</span></h1>
        </div>
        <button type="button" onClick={() => download(rows)} className="rounded-full border border-ink bg-white px-5 py-2.5 text-sm font-medium hover:bg-ink hover:text-white">
          Export CSV
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1 rounded-full bg-white p-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-4 py-2 text-sm capitalize ${filter === f ? "bg-ink text-white" : "hover:bg-mist"}`}
            >
              {f} <span className="opacity-60">{f === "all" ? data.applications.length : data.applications.filter((a) => a.status === f).length}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search applications"
          placeholder="Search name, email or city"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`${inputClass} max-w-xs`}
        />
      </div>

      <div className="grid gap-3 2xl:grid-cols-[1.6fr_1fr]">
        <div className="overflow-x-auto rounded-[24px] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="px-5 py-4 font-medium">Name</th>
                <th className="px-3 py-4 font-medium">Age</th>
                <th className="px-3 py-4 font-medium">Program</th>
                <th className="px-3 py-4 font-medium">Submitted</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => (
                <tr
                  key={a.id}
                  onClick={() => setSelectedId(a.id)}
                  className={`cursor-pointer border-t border-black/5 ${selectedId === a.id ? "bg-lilac/60" : "hover:bg-mist"}`}
                >
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{a.name}</p>
                    <p className="text-xs text-ink-soft">{a.email}</p>
                  </td>
                  <td className="px-3 py-3.5">
                    {a.age}
                    {a.age < 18 && <span className="ml-1.5 rounded-full bg-[#f8e6d6] px-2 py-0.5 text-[10px] font-medium">Minor</span>}
                  </td>
                  <td className="px-3 py-3.5">{a.program}</td>
                  <td className="px-3 py-3.5 whitespace-nowrap">{formatDate(a.submitted)}</td>
                  <td className="px-5 py-3.5"><StatusPill status={a.status} /></td>
                </tr>
              ))}
              {!rows.length && (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-ink-soft">No applications match.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <aside className="rounded-[24px] bg-white p-6">
          {selected ? (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold">{selected.name}</h2>
                  <p className="text-sm text-ink-soft">Applied {formatDate(selected.submitted)}</p>
                </div>
                <StatusPill status={selected.status} />
              </div>
              <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 text-sm">
                <dt className="text-ink-soft">Email</dt><dd className="break-all">{selected.email}</dd>
                <dt className="text-ink-soft">Phone</dt><dd>{selected.phone || "Not given"}</dd>
                <dt className="text-ink-soft">Age</dt><dd>{selected.age}</dd>
                <dt className="text-ink-soft">City</dt><dd>{selected.city || "Not given"}</dd>
                <dt className="text-ink-soft">Program</dt><dd>{selected.program}</dd>
                <dt className="text-ink-soft">Heard from</dt><dd>{selected.heard || "Not given"}</dd>
                {selected.guardian && (<><dt className="text-ink-soft">Guardian</dt><dd>{selected.guardian}</dd></>)}
              </dl>
              <div>
                <p className="text-sm text-ink-soft">Why they want to join</p>
                <p className="mt-1 rounded-2xl bg-mist p-4 text-sm leading-relaxed">{selected.reason}</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-ink-soft">Update status</p>
                <div className="flex flex-wrap gap-2">
                  {["reviewing", "accepted", "declined"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatus(selected.id, s)}
                      className={`rounded-full border px-4 py-2 text-sm ${selected.status === s ? "border-ink bg-ink text-white" : "border-black/20 hover:border-ink"}`}
                    >
                      {s === "reviewing" ? "Mark reviewing" : s === "accepted" ? "Accept" : "Decline"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid h-full min-h-48 place-items-center text-center text-sm text-ink-soft">
              Select an application to see the details and update its status.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

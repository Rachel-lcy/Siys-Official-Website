"use client";

import { shortProgram } from "@/lib/program";
import { useState } from "react";
import { StatusPill } from "@/components/ui";
import { formatDate, updateStore, useStore } from "@/lib/store";
import { Avatar, Drawer, PageHeader, StatusButtons, StatusTabs, searchClass, selectClass, tone } from "../parts";

const statuses = ["all", "new", "reviewing", "accepted", "declined"];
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

function UnderAge() {
  return (
    <span
      title="Under 18: guardian consent needed"
      className="ml-2 rounded-full bg-[#fdecd9] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#8a4b0f]"
    >
      Under 18
    </span>
  );
}

function ApplicationDrawer({ app, onClose, onStatus }) {
  return (
    <Drawer
      open={Boolean(app)}
      onClose={onClose}
      label={app ? `Application from ${app.name}` : undefined}
      header={
        app && (
          <div className="flex items-start gap-4">
            <Avatar name={app.name} size="h-12 w-12 text-base" />
            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold">{app.name}</h2>
              <p className="text-sm text-ink-soft">Applied {formatDate(app.submitted)}</p>
              <div className="mt-2">
                <StatusPill status={app.status} />
              </div>
            </div>
          </div>
        )
      }
      footer={
        app && (
          <>
            <p className="mb-3 text-sm text-ink-soft">Update status</p>
            <StatusButtons
              current={app.status}
              onPick={(s) => onStatus(app.id, s)}
              options={[
                { s: "reviewing", label: "Reviewing", on: tone.reviewing },
                { s: "accepted", label: "Accept", on: tone.good },
                { s: "declined", label: "Decline", on: tone.bad },
              ]}
            />
          </>
        )
      }
    >
      {app && (
        <>
          {app.age < 18 && (
            <p className="rounded-2xl bg-[#fdecd9] px-4 py-3 text-sm text-[#8a4b0f]">
              <b>Under 18.</b> Guardian consent is needed before the program starts.
            </p>
          )}
          <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-3 text-sm">
            <dt className="text-ink-soft">Email</dt>
            <dd className="break-all">
              <a href={`mailto:${app.email}`} className="underline underline-offset-4">
                {app.email}
              </a>
            </dd>
            <dt className="text-ink-soft">Phone</dt>
            <dd>{app.phone || "Not given"}</dd>
            <dt className="text-ink-soft">Age</dt>
            <dd>{app.age}</dd>
            <dt className="text-ink-soft">City</dt>
            <dd>{app.city || "Not given"}</dd>
            <dt className="text-ink-soft">Program</dt>
            <dd>{app.program}</dd>
            <dt className="text-ink-soft">Heard from</dt>
            <dd>{app.heard || "Not given"}</dd>
            {app.guardian && (
              <>
                <dt className="text-ink-soft">Guardian</dt>
                <dd>{app.guardian}</dd>
              </>
            )}
          </dl>
          <div>
            <p className="text-sm text-ink-soft">Why they want to join</p>
            <p className="mt-2 rounded-2xl bg-mist p-4 text-sm leading-relaxed">{app.reason}</p>
          </div>
        </>
      )}
    </Drawer>
  );
}

export function Applications() {
  const data = useStore();
  const [status, setStatusFilter] = useState("all");
  const [format, setFormat] = useState("all");
  const [age, setAge] = useState("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const q = query.trim().toLowerCase();
  const rows = data.applications
    .filter((a) => status === "all" || a.status === status)
    .filter((a) => format === "all" || shortProgram(a.program) === format)
    .filter((a) => age === "all" || (age === "under18" ? a.age < 18 : a.age >= 18))
    .filter((a) => !q || `${a.name} ${a.email} ${a.city}`.toLowerCase().includes(q))
    .sort((a, b) => (newestFirst ? b.submitted.localeCompare(a.submitted) : a.submitted.localeCompare(b.submitted)));
  const selected = data.applications.find((a) => a.id === selectedId) || null;
  const newCount = data.applications.filter((a) => a.status === "new").length;
  const filtered = format !== "all" || age !== "all" || q;

  function updateStatus(id, next) {
    updateStore((d) => {
      const app = d.applications.find((a) => a.id === id);
      if (app) app.status = next;
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Applications" meta={`${data.applications.length} total · ${newCount} new`}>
        <button
          type="button"
          onClick={() => download(rows)}
          className="rounded-full border border-ink bg-white px-5 py-2.5 text-sm font-medium hover:bg-ink hover:text-white"
        >
          Export CSV
        </button>
      </PageHeader>

      {/* Status tabs */}
      <StatusTabs
        options={statuses}
        value={status}
        onChange={setStatusFilter}
        count={(f) => (f === "all" ? data.applications.length : data.applications.filter((a) => a.status === f).length)}
      />

      {/* Search and filters */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label="Search applications"
          placeholder="Search name, email or city"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={searchClass}
        />
        <select aria-label="Format" value={format} onChange={(e) => setFormat(e.target.value)} className={selectClass}>
          <option value="all">All formats</option>
          <option value="5-Week">5-Week</option>
          <option value="5-Day">5-Day</option>
          <option value="Financial & AI">Financial &amp; AI</option>
        </select>
        <select aria-label="Age" value={age} onChange={(e) => setAge(e.target.value)} className={selectClass}>
          <option value="all">All ages</option>
          <option value="under18">Under 18</option>
          <option value="adult">18 and over</option>
        </select>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setFormat("all");
              setAge("all");
              setQuery("");
            }}
            className="px-2 text-sm text-ink-soft underline underline-offset-4 hover:text-ink"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-[24px] bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-5 py-4 font-medium">Name</th>
              <th className="px-3 py-4 font-medium">Age</th>
              <th className="px-3 py-4 font-medium">City</th>
              <th className="px-3 py-4 font-medium">Format</th>
              <th className="px-3 py-4 font-medium" aria-sort={newestFirst ? "descending" : "ascending"}>
                <button
                  type="button"
                  onClick={() => setNewestFirst((v) => !v)}
                  className="inline-flex items-center gap-1 uppercase tracking-wider hover:text-ink"
                >
                  Submitted <span aria-hidden="true">{newestFirst ? "↓" : "↑"}</span>
                </button>
              </th>
              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                className={`cursor-pointer border-t border-black/5 transition-colors ${
                  selectedId === a.id ? "bg-lilac/70" : "hover:bg-lilac/40"
                }`}
              >
                <td className="px-5 py-3">
                  <button
                    type="button"
                    onClick={() => setSelectedId(a.id)}
                    className="flex items-center gap-3 text-left"
                  >
                    <Avatar name={a.name} />
                    <span>
                      <span className="block font-medium">{a.name}</span>
                      <span className="block text-xs text-ink-soft">{a.email}</span>
                    </span>
                  </button>
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  {a.age}
                  {a.age < 18 && <UnderAge />}
                </td>
                <td className="px-3 py-3">{a.city}</td>
                <td className="px-3 py-3">
                  <span className="rounded-full border border-black/10 px-2.5 py-1 text-xs">{shortProgram(a.program)}</span>
                </td>
                <td className="whitespace-nowrap px-3 py-3">{formatDate(a.submitted)}</td>
                <td className="px-5 py-3">
                  <StatusPill status={a.status} />
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-ink-soft">
                  No applications match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-soft">Click a row to see the full application and update its status.</p>

      <ApplicationDrawer app={selected} onClose={() => setSelectedId(null)} onStatus={updateStatus} />
    </div>
  );
}

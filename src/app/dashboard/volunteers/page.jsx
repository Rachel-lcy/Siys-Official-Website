"use client";

import { useState } from "react";
import { StatusPill } from "@/components/ui";
import { formatDate, updateStore, useStore } from "@/lib/store";
import { Avatar, Drawer, PageHeader, StatusButtons, StatusTabs, searchClass, selectClass, tone } from "../parts";

const statuses = ["all", "new", "approved", "declined"];
const roles = ["Mentor", "Workshop support", "Events & programs", "Admin & operations"];
const pink = "bg-[#fde7f1] text-[#a3195b]";

// Background check (police information check with vulnerable sector). Older demo data has no value yet.
function CheckBadge({ value }) {
  const cleared = value === "cleared";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        cleared ? "bg-[#dff3e4] text-[#1f6b35]" : "bg-[#fdecd9] text-[#8a4b0f]"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cleared ? "bg-[#1f6b35]" : "bg-[#c2700f]"}`} />
      {cleared ? "Cleared" : "Pending"}
    </span>
  );
}

function VolunteerDrawer({ v, mentees, onClose, onUpdate }) {
  return (
    <Drawer
      open={Boolean(v)}
      onClose={onClose}
      label={v ? `Volunteer ${v.name}` : undefined}
      header={
        v && (
          <div className="flex items-start gap-4">
            <Avatar name={v.name} tone={pink} size="h-12 w-12 text-base" />
            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold">{v.name}</h2>
              <p className="text-sm text-ink-soft">
                {v.role} · signed up {formatDate(v.submitted)}
              </p>
              <div className="mt-2">
                <StatusPill status={v.status} />
              </div>
            </div>
          </div>
        )
      }
      footer={
        v && (
          <>
            <p className="mb-3 text-sm text-ink-soft">Update status</p>
            <StatusButtons
              current={v.status}
              onPick={(s) => onUpdate(v.id, { status: s })}
              options={[
                { s: "approved", label: "Approve", on: tone.good },
                { s: "declined", label: "Decline", on: tone.bad },
              ]}
            />
          </>
        )
      }
    >
      {v && (
        <>
          {/* Background check: needed before working with youth under 18 */}
          <div className="rounded-2xl border border-black/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold">Background check</p>
                <p className="text-xs text-ink-soft">Police information check with vulnerable sector</p>
              </div>
              <CheckBadge value={v.check} />
            </div>
            <button
              type="button"
              onClick={() => onUpdate(v.id, { check: v.check === "cleared" ? "pending" : "cleared" })}
              className="mt-3 text-sm font-bold text-purple-deep underline underline-offset-4"
            >
              {v.check === "cleared" ? "Mark as pending" : "Mark as cleared"}
            </button>
          </div>

          <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-3 text-sm">
            <dt className="text-ink-soft">Email</dt>
            <dd className="break-all">
              <a href={`mailto:${v.email}`} className="underline underline-offset-4">
                {v.email}
              </a>
            </dd>
            <dt className="text-ink-soft">Role</dt>
            <dd>{v.role}</dd>
            <dt className="text-ink-soft">Experience</dt>
            <dd>{v.expertise || "Not given"}</dd>
            <dt className="text-ink-soft">Availability</dt>
            <dd>{v.availability || "Not given"}</dd>
          </dl>

          {v.role === "Mentor" && (
            <div>
              <p className="text-sm text-ink-soft">Matched students</p>
              {mentees.length ? (
                <ul className="mt-2 space-y-2">
                  {mentees.map((s) => (
                    <li key={s.id} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-sm">
                      <Avatar name={s.name} size="h-8 w-8 text-[11px]" />
                      <span className="flex-1 font-medium">{s.name}</span>
                      <span className="text-xs text-ink-soft">{s.cohort}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 rounded-2xl bg-mist px-4 py-3 text-sm text-ink-soft">
                  No students matched yet. Match them on the Students page.
                </p>
              )}
            </div>
          )}
        </>
      )}
    </Drawer>
  );
}

export default function VolunteersPage() {
  const data = useStore();
  const [status, setStatus] = useState("all");
  const [role, setRole] = useState("all");
  const [check, setCheck] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const menteesOf = (name) => data.students.filter((s) => s.mentor === name);
  const q = query.trim().toLowerCase();
  const rows = data.volunteers
    .filter((v) => status === "all" || v.status === status)
    .filter((v) => role === "all" || v.role === role)
    .filter((v) => check === "all" || (v.check === "cleared" ? "cleared" : "pending") === check)
    .filter((v) => !q || `${v.name} ${v.email} ${v.expertise}`.toLowerCase().includes(q))
    .sort((a, b) => b.submitted.localeCompare(a.submitted));
  const selected = data.volunteers.find((v) => v.id === selectedId) || null;
  const newCount = data.volunteers.filter((v) => v.status === "new").length;
  const mentorsReady = data.volunteers.filter(
    (v) => v.role === "Mentor" && v.status === "approved" && v.check === "cleared",
  ).length;
  const filtered = role !== "all" || check !== "all" || q;

  function update(id, change) {
    updateStore((d) => {
      const v = d.volunteers.find((x) => x.id === id);
      if (v) Object.assign(v, change);
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Volunteers"
        meta={`${data.volunteers.length} total · ${newCount} new · ${mentorsReady} mentor${mentorsReady === 1 ? "" : "s"} ready to match`}
      />

      <StatusTabs
        options={statuses}
        value={status}
        onChange={setStatus}
        count={(s) => (s === "all" ? data.volunteers.length : data.volunteers.filter((v) => v.status === s).length)}
      />

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label="Search volunteers"
          placeholder="Search name, email or experience"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={searchClass}
        />
        <select aria-label="Role" value={role} onChange={(e) => setRole(e.target.value)} className={selectClass}>
          <option value="all">All roles</option>
          {roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <select aria-label="Background check" value={check} onChange={(e) => setCheck(e.target.value)} className={selectClass}>
          <option value="all">Any check status</option>
          <option value="pending">Check pending</option>
          <option value="cleared">Check cleared</option>
        </select>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setRole("all");
              setCheck("all");
              setQuery("");
            }}
            className="px-2 text-sm text-ink-soft underline underline-offset-4 hover:text-ink"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-[24px] bg-white">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-5 py-4 font-medium">Name</th>
              <th className="px-3 py-4 font-medium">Role</th>
              <th className="px-3 py-4 font-medium">Availability</th>
              <th className="px-3 py-4 font-medium">Students</th>
              <th className="px-3 py-4 font-medium">Background check</th>
              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((v) => {
              const mentees = menteesOf(v.name).length;
              return (
                <tr
                  key={v.id}
                  onClick={() => setSelectedId(v.id)}
                  className={`cursor-pointer border-t border-black/5 transition-colors ${
                    selectedId === v.id ? "bg-lilac/70" : "hover:bg-lilac/40"
                  }`}
                >
                  <td className="px-5 py-3">
                    <button type="button" onClick={() => setSelectedId(v.id)} className="flex items-center gap-3 text-left">
                      <Avatar name={v.name} tone={pink} />
                      <span>
                        <span className="block font-medium">{v.name}</span>
                        <span className="block text-xs text-ink-soft">{v.expertise}</span>
                      </span>
                    </button>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded-full border border-black/10 px-2.5 py-1 text-xs">{v.role}</span>
                  </td>
                  <td className="px-3 py-3">{v.availability || "—"}</td>
                  <td className="px-3 py-3">{v.role === "Mentor" ? mentees : <span className="text-ink-soft">—</span>}</td>
                  <td className="px-3 py-3">
                    <CheckBadge value={v.check} />
                  </td>
                  <td className="px-5 py-3">
                    <StatusPill status={v.status} />
                  </td>
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-ink-soft">
                  No volunteers match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-soft">Click a row to see full details, update the background check and approve.</p>

      <VolunteerDrawer
        v={selected}
        mentees={selected ? menteesOf(selected.name) : []}
        onClose={() => setSelectedId(null)}
        onUpdate={update}
      />
    </div>
  );
}

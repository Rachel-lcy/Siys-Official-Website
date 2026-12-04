"use client";

import { useState } from "react";
import { CommunityBoard } from "@/components/CommunityBoard";
import { REACTIONS, roleBadge } from "@/lib/community";
import { formatDate, newId, today, updateStore, useStore } from "@/lib/store";
import { Avatar, PageHeader, StatusTabs, selectClass } from "../parts";

import { sessionOf, studentsOf } from "../people";

// Everyone uses the same wall. Staff also get a Moderation tab for reports, hiding and the weekly question.
export default function CommunityPage() {
  const data = useStore();
  const { role, mentor } = sessionOf(data);
  if (role !== "mentor") return <StaffCommunity />;
  // A mentor's spaces are the cohorts of the students they mentor, current cohorts first
  const cohorts = [
    ...new Set(
      studentsOf(data)
        .filter((s) => s.mentor === mentor?.name)
        .sort((a, b) => a.unitsDone - b.unitsDone)
        .map((s) => s.cohort),
    ),
  ];
  return (
    <CommunityBoard
      actor={{
        id: mentor?.id,
        name: mentor?.name,
        role: "mentor",
        cohorts,
        unit: "",
      }}
    />
  );
}

const needsReview = (p) =>
  (p.reports > 0 && !p.reviewed) ||
  (p.replies || []).some((r) => r.reports > 0 && !r.reviewed);

// Staff: "Wall" to take part like everyone else, "Moderation" to keep it safe
function StaffCommunity() {
  const data = useStore();
  const reported = (data.posts || []).filter(needsReview).length;
  // Open on Moderation when something is waiting, otherwise on the wall
  const [tab, setTab] = useState(reported > 0 ? "moderation" : "wall");
  const cohorts = [
    ...new Set([
      ...(data.cohorts || []).map((c) => c.name),
      ...(data.posts || []).map((p) => p.cohort),
    ]),
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex gap-1 rounded-full bg-white p-1"
          role="tablist"
          aria-label="Community view"
        >
          {[
            { v: "wall", label: "💬 Wall" },
            { v: "moderation", label: "🛡️ Moderation", badge: reported },
          ].map((t) => (
            <button
              key={t.v}
              type="button"
              role="tab"
              aria-selected={tab === t.v}
              onClick={() => setTab(t.v)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm ${
                tab === t.v ? "bg-ink text-white" : "hover:bg-mist"
              }`}
            >
              {t.label}
              {t.badge > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-spark px-1.5 text-[11px] font-bold text-ink">
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-ink-soft">
          {tab === "wall"
            ? "You post and reply as SIYS team. Students see the SIYS TEAM badge."
            : "Review reports, hide posts and pin the weekly question."}
        </p>
      </div>
      {tab === "wall" ? (
        <CommunityBoard
          actor={{
            id: "staff",
            name: "SIYS team",
            role: "staff",
            cohorts,
            unit: "",
          }}
        />
      ) : (
        <CommunityAdmin />
      )}
    </div>
  );
}

// Staff view of every cohort wall: answer reports, hide posts, reply and set the weekly question.
function CommunityAdmin() {
  const data = useStore();
  const posts = data.posts || [];
  const ALL = "All SIYS (shared with every cohort)";
  const cohorts = [
    ALL,
    ...new Set([
      ...(data.cohorts || []).map((c) => c.name),
      ...posts.map((p) => p.cohort),
    ]),
  ];
  const [cohort, setCohort] = useState(cohorts[1] || ALL);
  const [tab, setTab] = useState("reported");
  const [question, setQuestion] = useState("");
  const [replies, setReplies] = useState({});

  const scopeOf = (p) => p.scope || "cohort";
  const inCohort = posts.filter((p) =>
    cohort === ALL
      ? scopeOf(p) === "all"
      : p.cohort === cohort && scopeOf(p) === "cohort",
  );
  const replyReported = (r) => r.reports > 0 && !r.reviewed;
  // A post needs review if it, or any reply under it, was reported
  const isReported = (p) =>
    (p.reports > 0 && !p.reviewed) || (p.replies || []).some(replyReported);
  const groups = {
    reported: inCohort.filter(isReported),
    all: inCohort.filter((p) => !p.hidden),
    hidden: inCohort.filter((p) => p.hidden),
  };
  const rows = [...groups[tab]].sort((a, b) => b.date.localeCompare(a.date));
  const reportedTotal = posts.filter(isReported).length;

  function change(id, fields) {
    updateStore((d) => {
      const p = d.posts.find((x) => x.id === id);
      if (p) Object.assign(p, fields);
    });
  }

  function changeReply(postId, replyId, fields) {
    updateStore((d) => {
      const r = d.posts
        .find((x) => x.id === postId)
        ?.replies?.find((x) => x.id === replyId);
      if (r) Object.assign(r, fields);
    });
  }

  function reply(id) {
    const text = (replies[id] || "").trim();
    if (!text) return;
    updateStore((d) => {
      const p = d.posts.find((x) => x.id === id);
      if (p)
        (p.replies ||= []).push({
          id: newId("r"),
          authorId: "staff",
          author: "SIYS team",
          role: "staff",
          date: today(),
          text,
        });
    });
    setReplies((r) => ({ ...r, [id]: "" }));
  }

  // One pinned question per cohort: the new one replaces the old pin
  function pinQuestion(e) {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    updateStore((d) => {
      (d.posts ||= []).forEach((p) => {
        if (p.cohort === cohort) p.pinned = false;
      });
      d.posts.push({
        id: newId("p"),
        cohort,
        authorId: "staff",
        author: "SIYS team",
        role: "staff",
        date: today(),
        pinned: true,
        unit: "",
        text: `This week's question: ${q}`,
        reactions: { heart: [], fire: [], clap: [], idea: [] },
        replies: [],
        reports: 0,
        hidden: false,
      });
    });
    setQuestion("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Community"
        meta={`${reportedTotal} to review across all spaces`}
      >
        <select
          aria-label="Cohort"
          value={cohort}
          onChange={(e) => setCohort(e.target.value)}
          className={selectClass}
        >
          {cohorts.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </PageHeader>

      {cohort !== ALL && (
        <form
          onSubmit={pinQuestion}
          className="flex flex-wrap items-center gap-2 rounded-[24px] bg-white p-4"
        >
          <label htmlFor="question" className="text-sm font-bold">
            📌 Weekly question
          </label>
          <input
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What did a customer tell you that changed your idea?"
            className="min-w-0 flex-1 rounded-full border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-purple"
          />
          <button
            type="submit"
            className="rounded-full bg-purple px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-deep"
          >
            Pin for {cohort}
          </button>
        </form>
      )}

      <StatusTabs
        options={["reported", "all", "hidden"]}
        value={tab}
        onChange={setTab}
        count={(t) => groups[t].length}
      />

      <ul className="space-y-3">
        {rows.map((p) => {
          const badge = roleBadge[p.role];
          const total = REACTIONS.reduce(
            (n, r) => n + (p.reactions?.[r.key]?.length || 0),
            0,
          );
          return (
            <li
              key={p.id}
              className={`rounded-[24px] bg-white p-5 ${p.hidden ? "opacity-60" : ""}`}
            >
              <div className="flex flex-wrap items-start gap-3">
                <Avatar name={p.author} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-bold">
                    {p.author}
                    {badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                    )}
                    {p.kind === "resource" && (
                      <span className="rounded-full bg-[#dff3e4] px-2 py-0.5 text-[10px] font-bold uppercase text-[#1f6b35]">
                        Resource
                      </span>
                    )}
                    {cohort === ALL && (
                      <span className="text-xs font-normal text-ink-soft">
                        {p.cohort}
                      </span>
                    )}
                    {p.pinned && (
                      <span className="rounded-full bg-spark px-2 py-0.5 text-[10px] font-bold uppercase">
                        Pinned
                      </span>
                    )}
                    {p.reports > 0 && !p.reviewed && (
                      <span className="rounded-full bg-[#fdecd9] px-2 py-0.5 text-[10px] font-bold uppercase text-[#8a4b0f]">
                        Post reported {p.reports}×
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-ink-soft">
                    {formatDate(p.date)}
                    {p.unit && ` · ${p.unit}`} · {total} reactions ·{" "}
                    {p.replies?.length || 0} replies
                  </p>
                  <p className="mt-2 leading-relaxed">{p.text}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  {p.reports > 0 && !p.reviewed && (
                    <button
                      type="button"
                      onClick={() => change(p.id, { reviewed: true })}
                      className="rounded-full border border-black/15 px-4 py-2 text-xs font-bold hover:border-ink"
                    >
                      Looks fine
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      change(p.id, { hidden: !p.hidden, reviewed: true })
                    }
                    className={`rounded-full px-4 py-2 text-xs font-bold ${
                      p.hidden
                        ? "border border-black/15 hover:border-ink"
                        : "bg-[#8f2424] text-white"
                    }`}
                  >
                    {p.hidden ? "Show again" : "Hide post"}
                  </button>
                </div>
              </div>

              {p.replies?.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-black/10 pt-4">
                  {p.replies.map((r) => (
                    <li
                      key={r.id}
                      className={`flex flex-wrap items-start gap-3 rounded-2xl px-4 py-3 text-sm ${
                        replyReported(r) ? "bg-[#fdecd9]" : "bg-mist"
                      } ${r.hidden ? "opacity-60" : ""}`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 font-bold">
                          {r.author}
                          {roleBadge[r.role] && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${roleBadge[r.role].cls}`}
                            >
                              {roleBadge[r.role].label}
                            </span>
                          )}
                          {replyReported(r) && (
                            <span className="text-[10px] font-bold uppercase text-[#8a4b0f]">
                              Reply reported {r.reports}×
                            </span>
                          )}
                          {r.hidden && (
                            <span className="text-[10px] font-bold uppercase text-ink-soft">
                              Hidden
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5">{r.text}</p>
                      </div>
                      <span className="flex gap-2">
                        {replyReported(r) && (
                          <button
                            type="button"
                            onClick={() =>
                              changeReply(p.id, r.id, { reviewed: true })
                            }
                            className="rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-bold"
                          >
                            Looks fine
                          </button>
                        )}
                        {r.role !== "staff" && (
                          <button
                            type="button"
                            onClick={() =>
                              changeReply(p.id, r.id, {
                                hidden: !r.hidden,
                                reviewed: true,
                              })
                            }
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                              r.hidden
                                ? "border border-black/15 bg-white"
                                : "bg-[#8f2424] text-white"
                            }`}
                          >
                            {r.hidden ? "Show" : "Hide"}
                          </button>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {!p.hidden && (
                <div className="mt-4 flex gap-2 border-t border-black/10 pt-4">
                  <input
                    aria-label={`Reply to ${p.author}`}
                    value={replies[p.id] || ""}
                    onChange={(e) =>
                      setReplies((r) => ({ ...r, [p.id]: e.target.value }))
                    }
                    onKeyDown={(e) => e.key === "Enter" && reply(p.id)}
                    placeholder="Reply as SIYS team…"
                    className="min-w-0 flex-1 rounded-full border border-black/15 px-4 py-2 text-sm outline-none focus:border-purple"
                  />
                  <button
                    type="button"
                    onClick={() => reply(p.id)}
                    className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-white"
                  >
                    Reply
                  </button>
                </div>
              )}
            </li>
          );
        })}
        {!rows.length && (
          <li className="rounded-[24px] bg-white p-10 text-center text-sm text-ink-soft">
            {tab === "reported"
              ? "Nothing to review. 🎉"
              : tab === "hidden"
                ? "No hidden posts."
                : "No posts in this cohort yet."}
          </li>
        )}
      </ul>
    </div>
  );
}
"use client";

import { useRef, useState } from "react";
import {
  REACTIONS,
  checkBeforePosting,
  isAlumni,
  roleBadge,
} from "@/lib/community";
import { formatDate, newId, today, updateStore, useStore } from "@/lib/store";

const initials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const avatarTone = {
  student: "bg-lilac text-purple-deep",
  alumni: "bg-spark text-ink",
  mentor: "bg-cyan",
  staff: "bg-ink text-white",
};

function ReplyBox({ onSend }) {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);
  function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const found = checkBeforePosting(text);
    if (found.length && !notes.length) return setNotes(found);
    onSend(text.trim());
    setText("");
    setNotes([]);
  }
  return (
    <form onSubmit={send} noValidate className="space-y-2">
      <div className="flex gap-2">
        <input
          aria-label="Write a reply"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setNotes([]);
          }}
          placeholder="Add your thoughts…"
          className="min-w-0 flex-1 rounded-full border border-black/15 bg-white px-4 py-2 text-sm outline-none focus:border-purple"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="rounded-full bg-purple px-4 py-2 text-xs font-bold text-white hover:bg-purple-deep disabled:cursor-not-allowed disabled:bg-black/15 disabled:text-ink-soft"
        >
          {notes.length ? "Send anyway" : "Send"}
        </button>
      </div>
      {notes.map((n) => (
        <p
          key={n}
          className="rounded-2xl bg-[#fdecd9] px-3 py-2 text-xs text-[#8a4b0f]"
          role="alert"
        >
          {n}
        </p>
      ))}
    </form>
  );
}

function ReportButton({ onReport, small }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        onReport();
        setDone(true);
      }}
      disabled={done}
      className={`text-ink-soft underline underline-offset-4 hover:text-ink disabled:no-underline ${small ? "text-[11px]" : "text-xs"}`}
    >
      {done ? "Reported. The SIYS team will take a look." : "Report"}
    </button>
  );
}

function Post({
  post,
  meId,
  people,
  showCohort,
  onReact,
  onReport,
  onReply,
  onReportReply,
}) {
  const [replying, setReplying] = useState(false);
  const replies = (post.replies || []).filter((r) => !r.hidden);
  // Students who have graduated show as Alumni
  const kindOf = (role, id) =>
    role === "student" && isAlumni(people[id]) ? "alumni" : role;
  const authorKind = kindOf(post.role, post.authorId);
  const badge = roleBadge[authorKind];
  return (
    <article
      className={`rounded-[24px] p-5 ${post.pinned ? "bg-spark" : "bg-white"}`}
    >
      {post.pinned && (
        <p className="mb-3 text-xs font-bold uppercase tracking-wider">
          📌 This week&apos;s question
        </p>
      )}
      <header className="flex items-center gap-3">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${avatarTone[authorKind]}`}
        >
          {post.role === "staff" ? "S" : initials(post.author)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-bold">
            {post.authorId === meId ? "You" : post.author}
            {badge && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${badge.cls}`}
              >
                {badge.label}
              </span>
            )}
            {post.kind === "resource" && (
              <span className="rounded-full bg-[#dff3e4] px-2 py-0.5 text-[10px] font-bold uppercase text-[#1f6b35]">
                📚 Resource
              </span>
            )}
          </p>
          <p
            className={`text-xs ${post.pinned ? "text-ink/70" : "text-ink-soft"}`}
          >
            {showCohort && post.role === "student" && `${post.cohort} · `}
            {formatDate(post.date)}
            {post.unit && ` · ${post.unit}`}
          </p>
        </div>
      </header>

      <p className="mt-3 whitespace-pre-line leading-relaxed">{post.text}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {REACTIONS.map((r) => {
          const who = post.reactions?.[r.key] || [];
          const mine = who.includes(meId);
          return (
            <button
              key={r.key}
              type="button"
              onClick={() => onReact(post.id, r.key)}
              aria-pressed={mine}
              aria-label={`${r.label}${who.length ? `, ${who.length}` : ""}`}
              className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm transition-transform active:scale-95 ${
                mine
                  ? "border-purple bg-lilac"
                  : post.pinned
                    ? "border-ink/15 bg-white/60"
                    : "border-black/10 hover:bg-mist"
              }`}
            >
              <span aria-hidden="true">{r.emoji}</span>
              {who.length > 0 && (
                <span className="text-xs font-bold">{who.length}</span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setReplying((v) => !v)}
          aria-expanded={replying}
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${post.pinned ? "bg-white/60" : "hover:bg-mist"}`}
        >
          💬 {replies.length > 0 ? replies.length : "Reply"}
        </button>
        {post.authorId !== meId &&
          post.role !== "staff" &&
          meId !== "staff" && (
            <span className="ml-auto">
              <ReportButton onReport={() => onReport(post.id)} />
            </span>
          )}
      </div>

      {(replies.length > 0 || replying) && (
        <ul className="mt-4 space-y-2 border-t border-black/10 pt-4">
          {replies.map((r) => (
            <li
              key={r.id}
              className="flex gap-3 rounded-2xl bg-mist/80 px-4 py-3 text-sm"
            >
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold ${avatarTone[kindOf(r.role, r.authorId)]}`}
              >
                {r.role === "staff" ? "S" : initials(r.author)}
              </span>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-bold">
                  {r.authorId === meId ? "You" : r.author}
                  {roleBadge[kindOf(r.role, r.authorId)] && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${roleBadge[kindOf(r.role, r.authorId)].cls}`}
                    >
                      {roleBadge[kindOf(r.role, r.authorId)].label}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 leading-relaxed">{r.text}</p>
                {r.authorId !== meId &&
                  r.role !== "staff" &&
                  meId !== "staff" && (
                    <p className="mt-1">
                      <ReportButton
                        small
                        onReport={() => onReportReply(post.id, r.id)}
                      />
                    </p>
                  )}
              </div>
            </li>
          ))}
          {replying && (
            <li>
              <ReplyBox onSend={(text) => onReply(post.id, text)} />
            </li>
          )}
        </ul>
      )}
    </article>
  );
}

// The community wall, shared by students, alumni and mentors.
// actor: who is using it { id, name, role, cohorts, unit }. cohorts are the cohort spaces they belong to.
export function CommunityBoard({ actor }) {
  const data = useStore();
  const meId = actor.id;
  const cohorts = actor.cohorts.filter(Boolean);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [warning, setWarning] = useState([]);
  const [space, setSpace] = useState(cohorts[0] || "all");
  const [resourcesOnly, setResourcesOnly] = useState(false);
  const [scope, setScope] = useState(cohorts[0] || "all");
  const [isResource, setIsResource] = useState(false);
  const box = useRef(null);

  const people = Object.fromEntries(data.students.map((s) => [s.id, s]));
  const scopeOf = (p) => p.scope || "cohort";
  const visible = (data.posts || []).filter((p) => !p.hidden);
  // A cohort space shows posts kept inside that cohort. All SIYS shows posts shared with everyone.
  const inSpace = visible.filter((p) =>
    space === "all"
      ? scopeOf(p) === "all"
      : p.cohort === space && scopeOf(p) === "cohort",
  );
  const pinned = space !== "all" ? inSpace.filter((p) => p.pinned) : [];
  const feed = inSpace
    .filter((p) => !p.pinned)
    .filter((p) => !resourcesOnly || p.kind === "resource")
    .sort((a, b) => b.date.localeCompare(a.date));
  const alumniCount = data.students.filter(isAlumni).length;
  const spaces = [
    ...cohorts.map((c) => ({ v: c, label: c })),
    { v: "all", label: "All SIYS" },
  ];
  const scopeHint =
    scope === "all"
      ? "Every current student and graduate, plus mentors and the SIYS team"
      : `Only ${scope}, their mentors and the SIYS team`;

  function publish() {
    updateStore((d) => {
      (d.posts ||= []).push({
        id: newId("p"),
        cohort: scope === "all" ? cohorts[0] || "" : scope,
        scope: scope === "all" ? "all" : "cohort",
        kind: isResource ? "resource" : undefined,
        authorId: meId,
        author: actor.name,
        role: actor.role,
        date: today(),
        unit: actor.unit || "",
        text: text.trim(),
        reactions: { heart: [], fire: [], clap: [], idea: [] },
        replies: [],
        reports: 0,
        hidden: false,
      });
    });
    setText("");
    setWarning([]);
    setIsResource(false);
    setSpace(scope);
  }

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return setError("Write something first.");
    const found = checkBeforePosting(text);
    if (found.length && !warning.length) {
      setWarning(found);
      return;
    }
    publish();
  }

  function react(id, key) {
    updateStore((d) => {
      const p = d.posts.find((x) => x.id === id);
      if (!p) return;
      p.reactions ||= {};
      const list = (p.reactions[key] ||= []);
      const i = list.indexOf(meId);
      if (i >= 0) list.splice(i, 1);
      else list.push(meId);
    });
  }

  function report(id) {
    updateStore((d) => {
      const p = d.posts.find((x) => x.id === id);
      if (p) p.reports = (p.reports || 0) + 1;
    });
  }

  function reply(postId, text) {
    updateStore((d) => {
      const p = d.posts.find((x) => x.id === postId);
      if (p)
        (p.replies ||= []).push({
          id: newId("r"),
          authorId: meId,
          author: actor.name,
          role: actor.role,
          date: today(),
          text,
          reports: 0,
          hidden: false,
        });
    });
  }

  function reportReply(postId, replyId) {
    updateStore((d) => {
      const r = d.posts
        .find((x) => x.id === postId)
        ?.replies?.find((x) => x.id === replyId);
      if (r) r.reports = (r.reports || 0) + 1;
    });
  }

  function answer(prompt) {
    setText(
      `${prompt.replace(/^This week's question:\s*/i, "").split("?")[0]}? `,
    );
    setScope(space);
    requestAnimationFrame(() => box.current?.focus());
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-start">
      <aside className="space-y-4 lg:sticky lg:top-6">
        <section className="rounded-[28px] bg-lilac p-5 md:p-8">
          <p className="text-sm text-ink-soft">
            {actor.role === "staff"
              ? `SIYS team · ${cohorts.length} cohorts and all SIYS`
              : actor.role === "mentor"
                ? `Mentor · ${cohorts.join(", ") || "no cohort yet"}`
                : `${cohorts[0]} · ${data.students.filter((s) => s.cohort === cohorts[0]).length} classmates · ${alumniCount} graduates`}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
            SIYS <span className="headline-italic font-normal">community</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed">
            {actor.role === "staff"
              ? "Join the conversation: cheer students on, answer questions and share news and opportunities."
              : actor.role === "mentor"
                ? "Cheer your students on, answer questions and share what you know."
                : "Share wins, ask questions and help each other. Graduates stay part of the family and share what they've learned."}
          </p>

          <form onSubmit={submit} noValidate className="mt-5 space-y-3">
            <textarea
              ref={box}
              rows={4}
              aria-label="New post"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setError("");
                setWarning([]);
              }}
              placeholder={
                actor.role !== "student"
                  ? "A tip, an opportunity or a shout-out…"
                  : "What's a win from this week?"
              }
              className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3 outline-none focus:border-purple"
            />
            <fieldset className="flex flex-wrap items-center gap-2">
              <legend className="sr-only">Who sees this post</legend>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-deep">
                Post to
              </span>
              {spaces.map((sc) => (
                <label
                  key={sc.v}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-purple ${
                    scope === sc.v ? "bg-purple text-white" : "bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="scope"
                    value={sc.v}
                    checked={scope === sc.v}
                    onChange={() => setScope(sc.v)}
                    className="sr-only"
                  />
                  {sc.label}
                </label>
              ))}
              <label className="ml-auto flex cursor-pointer items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={isResource}
                  onChange={(e) => setIsResource(e.target.checked)}
                  className="accent-purple"
                />
                📚 It&apos;s a resource or opportunity
              </label>
            </fieldset>
            <p className="text-xs text-ink-soft">{scopeHint}.</p>
            {warning.length > 0 && (
              <div
                className="space-y-1 rounded-2xl bg-[#fdecd9] px-4 py-3 text-sm text-[#8a4b0f]"
                role="alert"
              >
                {warning.map((w) => (
                  <p key={w}>{w}</p>
                ))}
                <p>Edit your post, or tap Post anyway.</p>
              </div>
            )}
            {error && <p className="text-xs text-red-700">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-purple py-3 text-sm font-bold text-white hover:bg-purple-deep"
            >
              {warning.length
                ? "Post anyway"
                : scope === "all"
                  ? "Post to all SIYS"
                  : `Post to ${scope}`}
            </button>
          </form>
        </section>

        <section className="rounded-[24px] bg-white p-5 text-xs leading-relaxed text-ink-soft">
          <p className="font-bold text-ink">Wall guidelines</p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>
              Choose who sees each post: one cohort, or all SIYS students and
              graduates.
            </li>
            <li>
              Be kind. Share ideas and feedback, and celebrate effort, not just
              results.
            </li>
            <li>
              No insults, bullying or hurtful language. Posts like that are
              removed.
            </li>
            <li>
              Keep phone numbers, addresses and private details off the wall.
              There are no private messages.
            </li>
            <li>See something that isn&apos;t okay? Tap Report.</li>
          </ul>
        </section>
      </aside>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex flex-wrap gap-1 rounded-full bg-white p-1"
            role="tablist"
            aria-label="Community space"
          >
            {spaces.map((t) => (
              <button
                key={t.v}
                type="button"
                role="tab"
                aria-selected={space === t.v}
                onClick={() => {
                  setSpace(t.v);
                  setScope(t.v);
                }}
                className={`rounded-full px-4 py-2 text-sm ${space === t.v ? "bg-ink text-white" : "hover:bg-mist"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setResourcesOnly((v) => !v)}
            aria-pressed={resourcesOnly}
            className={`rounded-full border px-4 py-2 text-sm ${
              resourcesOnly
                ? "border-[#1f6b35] bg-[#dff3e4] text-[#1f6b35]"
                : "border-black/10 bg-white"
            }`}
          >
            📚 Resources only
          </button>
        </div>
        {pinned.map((p) => (
          <div key={p.id} className="space-y-2">
            <Post
              post={p}
              meId={meId}
              people={people}
              showCohort={false}
              onReact={react}
              onReport={report}
              onReply={reply}
              onReportReply={reportReply}
            />
            <button
              type="button"
              onClick={() => answer(p.text)}
              className="ml-2 text-sm font-bold text-purple-deep underline underline-offset-4"
            >
              Answer this question
            </button>
          </div>
        ))}
        {feed.map((p) => (
          <Post
            key={p.id}
            post={p}
            meId={meId}
            people={people}
            showCohort={space === "all"}
            onReact={react}
            onReport={report}
            onReply={reply}
            onReportReply={reportReply}
          />
        ))}
        {!feed.length && (
          <p className="rounded-[24px] bg-white p-8 text-center text-sm text-ink-soft">
            {resourcesOnly
              ? "No resources shared here yet."
              : "Nothing here yet. Be the first to share something!"}
          </p>
        )}
      </section>
    </div>
  );
}
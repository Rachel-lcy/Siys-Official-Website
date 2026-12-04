import { audienceOf } from "@/lib/store";
import { UNLOCK_IN_ORDER, units } from "@/lib/units";

// Weekly mentor check-in. Move this into the cohort settings once there is a database.
export const CHECKIN = { day: 4, label: "Thursdays", time: "6:00 pm" }; // 4 = Thursday

const DAY = 86400000;
const at = (iso) => new Date(`${iso}T12:00:00`);
export const daysBetween = (from, to) => Math.round((at(to) - at(from)) / DAY);

function nextCheckin(now) {
  const d = at(now);
  const add = (CHECKIN.day - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + add);
  return d.toISOString().slice(0, 10);
}

// Everything the student area needs, worked out in one place so Home, Units and Journal agree.
export function studentState(data, now) {
  const me = data.students.find((s) => s.id === data.me.studentId);
  const progress = data.me.progress;
  const isDone = (u) => Boolean(progress[u.id]?.done);
  const answeredIn = (u) => Object.values(progress[u.id]?.answers || {}).filter((a) => a && a.trim()).length;

  const doneCount = units.filter(isDone).length;
  const current = units.find((u) => !isDone(u)) || null;

  const unitStatus = (u) => {
    if (isDone(u)) return "done";
    if (current && u.id === current.id) return "current";
    if (!UNLOCK_IN_ORDER) return "open";
    return "locked";
  };

  const mentor = me && data.volunteers.find((v) => v.name === me.mentor);
  const pitchDay = now
    ? data.events
        .filter((e) => e.type === "Graduation" && e.date >= now)
        .sort((a, b) => a.date.localeCompare(b.date))[0]
    : null;
  const events = now
    ? data.events
        .filter((e) => e.date >= now && audienceOf(e) !== "volunteers")
        .sort((a, b) => a.date.localeCompare(b.date))
    : [];

  const journalThisWeek = now ? data.me.journal.some((j) => daysBetween(j.date, now) < 7) : false;
  const checkedIn = current ? Boolean(data.me.checkins?.[current.id]) : false;

  // This week's to-do list, built from the current unit
  const tasks = current
    ? [
        {
          id: "worksheet",
          label: `Answer the ${current.title.toLowerCase()} worksheet`,
          detail: `${answeredIn(current)} of ${current.questions.length} questions answered`,
          done: answeredIn(current) === current.questions.length,
          href: `/student/units/${current.id}`,
        },
        {
          id: "checkin",
          label: me?.mentor && me.mentor !== "Not assigned" ? `Check in with ${me.mentor.split(" ")[0]}` : "Check in with your mentor",
          detail: now ? `${CHECKIN.label} ${CHECKIN.time}` : "",
          done: checkedIn,
          toggle: true,
        },
        {
          id: "journal",
          label: "Write one journal entry",
          detail: journalThisWeek ? "Done this week" : "What did you try? What surprised you?",
          done: journalThisWeek,
          href: "/student/journal",
        },
      ]
    : [];

  return {
    me,
    mentor,
    doneCount,
    current,
    unitStatus,
    answeredIn,
    tasks,
    events,
    pitchDay,
    daysToPitch: pitchDay ? daysBetween(now, pitchDay.date) : null,
    nextCheckin: now ? nextCheckin(now) : null,
  };
}

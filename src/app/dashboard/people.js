// Shared helpers for the dashboard: who is signed in, and how each student is doing.
import { units } from "@/lib/units";

export const TOTAL_UNITS = units.length;
export const AT_RISK_DAYS = 7;
export const UNASSIGNED = "Not assigned";

// Pages a mentor may open. Everything else in the dashboard is staff only.
export const MENTOR_PAGES = ["/dashboard", "/dashboard/my-students", "/dashboard/journals", "/dashboard/community"];

export function sessionOf(data) {
  const session = data.session || { role: "staff" };
  if (session.role !== "mentor") return { role: "staff", mentor: null };
  const mentor = data.volunteers.find((v) => v.id === session.volunteerId) || null;
  return { role: "mentor", mentor };
}

export function daysSince(iso, now) {
  if (!iso || !now) return 0;
  return Math.round((new Date(`${now}T12:00:00`) - new Date(`${iso}T12:00:00`)) / 86400000);
}

// graduated: finished every unit · at risk: no activity for a week · active: everyone else
export function stageOf(s, now) {
  if (s.unitsDone >= TOTAL_UNITS) return "graduated";
  if (daysSince(s.lastActive, now) >= AT_RISK_DAYS) return "at risk";
  return "active";
}

// The demo student's progress comes from the student area, so every view agrees.
export function studentsOf(data) {
  const myDone = Object.values(data.me.progress).filter((p) => p.done).length;
  return data.students.map((s) => (s.id === data.me.studentId ? { ...s, unitsDone: myDone } : s));
}

// Journal entries a student chose to share with their mentor. Only the demo student keeps a journal for now.
export function sharedJournalsOf(data, studentId) {
  if (studentId !== data.me.studentId) return [];
  return data.me.journal.filter((j) => (j.visibility || (j.shared ? "mentor" : "private")) === "mentor");
}

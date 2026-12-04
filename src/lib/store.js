"use client";

// DEMO DATA STORE
// Everything the dashboard and student area show comes from here.
// For now the data is saved in the browser (localStorage) so the demo works without a server.
// When Supabase is connected, replace the read and update functions below with Supabase calls.
// The pages that use useStore() and updateStore() do not need to change.

import { useSyncExternalStore } from "react";

const KEY = "siys-demo-v1";

export const seed = {
  applications: [
    { id: "a1", name: "Nadia Okafor", email: "nadia.o@example.com", phone: "403-555-0141", age: 17, city: "Calgary", program: "5-Week Weekly (1 session a week)", heard: "School", reason: "I want to start a natural hair care business.", guardian: "Grace Okafor", status: "new", submitted: "2026-11-23" },
    { id: "a2", name: "Daniel Mensah", email: "d.mensah@example.com", phone: "403-555-0187", age: 21, city: "Calgary", program: "5-Week Weekly (1 session a week)", heard: "Instagram", reason: "I make music and want to turn it into a real business.", guardian: "", status: "new", submitted: "2026-11-22" },
    { id: "a3", name: "Leila Haddad", email: "leila.h@example.com", phone: "587-555-0112", age: 19, city: "Airdrie", program: "5-Day Intensive (1 hour a day)", heard: "Friend", reason: "I moved to Canada last year and want to build a network.", guardian: "", status: "reviewing", submitted: "2026-11-20" },
    { id: "a4", name: "Kwame Asante", email: "kwame.a@example.com", phone: "403-555-0163", age: 16, city: "Calgary", program: "5-Week Weekly (1 session a week)", heard: "Community centre", reason: "I fix phones for my friends and want to charge for it.", guardian: "Ama Asante", status: "reviewing", submitted: "2026-11-18" },
    { id: "a5", name: "Sofia Ramirez", email: "sofia.r@example.com", phone: "587-555-0198", age: 23, city: "Calgary", program: "5-Week Weekly (1 session a week)", heard: "LinkedIn", reason: "I want to launch a catering business for my community.", guardian: "", status: "accepted", submitted: "2026-11-12" },
    { id: "a6", name: "Ibrahim Yusuf", email: "ibrahim.y@example.com", phone: "403-555-0120", age: 20, city: "Chestermere", program: "5-Day Intensive (1 hour a day)", heard: "Friend", reason: "I want to learn how to pitch my clothing brand.", guardian: "", status: "accepted", submitted: "2026-11-10" },
    { id: "a7", name: "Chloe Nguyen", email: "chloe.n@example.com", phone: "587-555-0155", age: 26, city: "Calgary", program: "5-Week Weekly (1 session a week)", heard: "Google", reason: "I want to start a design studio.", guardian: "", status: "declined", submitted: "2026-11-08" },
  ],
  volunteers: [
    // check: background check (police information check with vulnerable sector), "pending" or "cleared"
    { id: "v1", name: "Priya Shah", email: "priya.s@example.com", role: "Mentor", expertise: "Small business accounting", availability: "Weekday evenings", status: "new", check: "pending", submitted: "2026-11-21" },
    { id: "v4", name: "Aisha Rahman", email: "aisha.r@example.com", role: "Workshop support", expertise: "Graphic design, Canva", availability: "Saturdays", status: "new", check: "pending", submitted: "2026-11-19" },
    { id: "v2", name: "Marcus Bell", email: "m.bell@example.com", role: "Mentor", expertise: "Venture capital", availability: "Graduation days", status: "approved", check: "cleared", submitted: "2026-11-15" },
    { id: "v3", name: "Hannah Lee", email: "hannah.l@example.com", role: "Mentor", expertise: "Youth work, public speaking", availability: "Saturdays", status: "approved", check: "cleared", submitted: "2026-11-02" },
    { id: "v5", name: "Tom Fischer", email: "tom.f@example.com", role: "Admin & operations", expertise: "Spreadsheets, scheduling", availability: "Weekday mornings", status: "approved", check: "pending", submitted: "2026-10-28" },
  ],
  // One class code per cohort. Students type it once, the first time they join.
  cohorts: [
    { id: "c1", name: "Winter 2027", code: "WINTER27-7QMP", open: true },
    { id: "c2", name: "Fall 2026", code: "FALL26-3HDR", open: false },
  ],
  students: [
    { id: "s1", name: "Jordan Clarke", email: "jordan.c@example.com", cohort: "Winter 2027", mentor: "Marcus Bell", unitsDone: 2, lastActive: "2026-11-25" },
    { id: "s2", name: "Amina Bello", email: "amina.b@example.com", cohort: "Winter 2027", mentor: "Hannah Lee", unitsDone: 3, lastActive: "2026-11-24" },
    { id: "s3", name: "Tyler Brooks", email: "tyler.b@example.com", cohort: "Winter 2027", mentor: "Hannah Lee", unitsDone: 1, lastActive: "2026-11-19" },
    { id: "s4", name: "Mei Chen", email: "mei.c@example.com", cohort: "Fall 2026", mentor: "Marcus Bell", unitsDone: 5, lastActive: "2026-11-02" },
    { id: "s5", name: "Samuel Osei", email: "samuel.o@example.com", cohort: "Fall 2026", mentor: "Hannah Lee", unitsDone: 5, lastActive: "2026-10-30" },
  ],
  // audience: who sees it in their area. "students", "volunteers" or "everyone"
  events: [
    { id: "e1", title: "Winter cohort info session", date: "2026-12-05", time: "6:00 pm", location: "Online", type: "Info session", audience: "everyone", link: "https://zoom.us/j/0000000000", description: "Meet the team, hear how the 5-week and 5-day formats work, and ask anything before the winter cohort starts." },
    { id: "e2", title: "Mentor orientation", date: "2026-12-12", time: "10:00 am", location: "Calgary Central Library", type: "Volunteers", audience: "volunteers", link: "", description: "Training for new mentors: the program, safeguarding when working with youth under 18, and how weekly check-ins work." },
    { id: "e3", title: "Winter cohort kick-off", date: "2027-01-14", time: "6:00 pm", location: "Calgary Central Library", type: "Program", audience: "students", link: "", description: "First session of the winter cohort. Meet your classmates and mentor and start Unit 1. Bring a notebook." },
    { id: "e4", title: "Graduation showcase", date: "2027-02-11", time: "5:30 pm", location: "Calgary Central Library", type: "Graduation", audience: "everyone", link: "", description: "Graduates pitch their ideas to the community. Family, friends, mentors and partners are welcome." },
  ],
  // Community wall. scope "cohort": only that cohort sees it. scope "all": every current student and alumni see it.
  // role: "student", "mentor" or "staff". kind "resource" marks jobs, contacts, events and tools to share.
  // reactions list who reacted, by person id.
  posts: [
    { id: "p1", cohort: "Winter 2027", authorId: "staff", author: "SIYS team", role: "staff", date: "2026-11-30", pinned: true, unit: "Week 3 · Strategy and money", text: "This week's question: what did a real customer tell you that changed your idea? One sentence is enough.", reactions: { heart: ["s2"], fire: [], clap: ["s3"], idea: [] }, replies: [], reports: 0, hidden: false },
    { id: "p2", cohort: "Winter 2027", authorId: "s2", author: "Amina Bello", role: "student", date: "2026-12-02", unit: "Week 4 · Your brand and pitch", text: "Finished my one-page plan! Turns out my braiding prices were too low for the time it takes. Raised them by $15 and two clients still booked 🙌", reactions: { heart: ["s1", "s3"], fire: ["v2"], clap: ["v3"], idea: [] }, replies: [{ id: "r1", authorId: "v3", author: "Hannah Lee", role: "mentor", date: "2026-12-02", text: "This is exactly what pricing with confidence looks like. Proud of you, Amina!" }], reports: 0, hidden: false },
    { id: "p3", cohort: "Winter 2027", authorId: "v2", author: "Marcus Bell", role: "mentor", date: "2026-12-01", unit: "", text: "Mentor tip: when someone says your idea is great, ask them \"would you pay for it today?\" The answer tells you a lot more.", reactions: { heart: [], fire: ["s2"], clap: [], idea: ["s1", "s3"] }, replies: [], reports: 0, hidden: false },
    { id: "p4", cohort: "Winter 2027", authorId: "s3", author: "Tyler Brooks", role: "student", date: "2026-11-28", unit: "Week 2 · Problem discovery", text: "Interviewed 3 gamers about a tournament night idea. All of them said the hard part is finding a venue, not players. Changing my plan.", reactions: { heart: ["s2"], fire: [], clap: ["v3"], idea: ["v2"] }, replies: [], reports: 0, hidden: false },
    { id: "p5", cohort: "Fall 2026", authorId: "s4", author: "Mei Chen", role: "student", date: "2026-10-30", unit: "Week 5 · Graduation showcase", text: "Pitched my tutoring app at graduation today. So nervous but I did it!", reactions: { heart: [], fire: [], clap: [], idea: [] }, replies: [], reports: 0, hidden: false },
    { id: "p6", scope: "all", kind: "resource", cohort: "Fall 2026", authorId: "s5", author: "Samuel Osei", role: "student", date: "2026-12-03", unit: "", text: "For anyone pricing a product: the Calgary Public Library has free one-on-one business advice sessions. They helped me set up my first invoice. Happy to share what I learned, just reply here.", reactions: { heart: ["s2"], fire: [], clap: [], idea: ["s1", "s3", "v2"] }, replies: [{ id: "r2", authorId: "s2", author: "Amina Bello", role: "student", date: "2026-12-03", text: "Booking one this week, thank you Samuel!", reports: 0, hidden: false }], reports: 0, hidden: false },
    { id: "p7", scope: "all", cohort: "Fall 2026", authorId: "s4", author: "Mei Chen", role: "student", date: "2026-12-01", unit: "", text: "One month after graduating: my tutoring app has 12 paying families now. Winter cohort, the customer interviews in Week 2 feel awkward but they are the most useful thing you will do. You've got this 💪", reactions: { heart: ["s1", "s2", "v3"], fire: ["s3"], clap: [], idea: [] }, replies: [], reports: 0, hidden: false },
  ],
  // Who is signed in to the dashboard. role "staff" sees everything. role "mentor" only sees their own students.
  session: { role: "staff" },
  // The logged-in demo student (Jordan Clarke)
  me: {
    studentId: "s1",
    progress: {
      "1": {
        done: true,
        answers: {
          0: "Fixing bikes, explaining homework, planning group trips.",
          1: "Moving schools twice taught me to make friends fast and ask for help.",
          2: "Bike repairs near my area are slow and too expensive for students.",
        },
      },
      "2": {
        done: true,
        answers: {
          0: "Students and delivery riders who need their bike fixed the same day.",
          1: "Three people at the skate park said fast and cheap matter most.",
          2: "Most wait a week at a shop or stop riding until they can afford it.",
        },
      },
    },
    journal: [
      { id: "j2", date: "2026-11-27", visibility: "mentor", unit: "Week 2 · Problem discovery", text: "Honestly I almost skipped the interviews. Talking to strangers is hard for me. But the second one went better than I expected.", comments: [] },
      { id: "j1", date: "2026-11-20", visibility: "private", text: "Talked to three people at the skate park about bike repairs. Everyone said fast and cheap matters most." },
    ],
  },
};

let cache = null;
const listeners = new Set();

function read() {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    // Fill in any section added after this browser first saved its data (for example cohorts)
    cache = raw ? { ...seed, ...JSON.parse(raw) } : seed;
  } catch {
    cache = seed;
  }
  return cache;
}

function write(next) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode). The demo still works until refresh.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStore() {
  return useSyncExternalStore(subscribe, read, () => seed);
}

export function updateStore(change) {
  const next = structuredClone(read());
  change(next);
  write(next);
}

// Who an event is for. Older events saved before this field existed fall back on their type.
export function audienceOf(e) {
  return e.audience || (e.type === "Volunteers" ? "volunteers" : "everyone");
}

// Class code from a cohort name: "Spring 2027" -> "SPRING27-K4X9".
// Letters and digits that look alike (0/O, 1/I/L) are left out so codes are easy to read aloud.
export function makeClassCode(name) {
  const [season = "CLASS", year = ""] = name.trim().toUpperCase().split(/\s+/);
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let tail = "";
  for (let i = 0; i < 4; i++) tail += chars[Math.floor(Math.random() * chars.length)];
  return `${season.replace(/[^A-Z]/g, "")}${year.slice(-2)}-${tail}`;
}

export function resetStore() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  cache = seed;
  listeners.forEach((l) => l());
}

export function newId(prefix) {
  return `${prefix}${Date.now().toString(36)}`;
}

const noop = () => () => {};

// Today's date, read in the browser only (pages are pre-built without a "today").
export function useToday() {
  return useSyncExternalStore(noop, () => new Date().toISOString().slice(0, 10), () => "");
}

// Use inside event handlers only.
export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
}
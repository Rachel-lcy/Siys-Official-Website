// Cohort wall rules shared by the student area and the staff dashboard.

// Positive reactions only. No dislikes, and no ranking by popularity.
export const REACTIONS = [
  { key: "heart", emoji: "❤️", label: "Love it" },
  { key: "fire", emoji: "🔥", label: "Fire" },
  { key: "clap", emoji: "👏", label: "Well done" },
  { key: "idea", emoji: "💡", label: "Great idea" },
];

// Who can see a journal entry
export const VISIBILITY = [
  { value: "private", icon: "🔒", label: "Only me", hint: "You and the SIYS team" },
  { value: "mentor", icon: "👀", label: "My mentor", hint: "Your mentor and the SIYS team" },
  { value: "cohort", icon: "🎉", label: "Cohort wall", hint: "Everyone in your cohort" },
];

// Entries saved before visibility existed used a true/false "shared" flag
export const visibilityOf = (j) => j.visibility || (j.shared ? "mentor" : "private");

// Many students are under 18, so remind them before they post contact details publicly.
export function personalInfoIn(text) {
  const found = [];
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(text)) found.push("an email address");
  if (/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(text)) found.push("a phone number");
  if (/\b\d{1,5}\s+\w+(\s\w+)?\s+(street|st|avenue|ave|road|rd|drive|dr|boulevard|blvd|way|crescent|cres)\b/i.test(text))
    found.push("a street address");
  return found;
}

// Where a post can go
export const SCOPES = [
  { value: "cohort", label: "My cohort", hint: "Only your cohort, mentors and the SIYS team" },
  { value: "all", label: "All SIYS", hint: "Every current student and graduate" },
];

// Graduates keep their account and take part in the wider community
export const isAlumni = (student) => Boolean(student && student.unitsDone >= 5);

export const roleBadge = {
  alumni: { label: "Alumni", cls: "bg-spark text-ink" },
  mentor: { label: "Mentor", cls: "bg-cyan/30 text-[#0b5a72]" },
  staff: { label: "SIYS team", cls: "bg-purple text-white" },
};

// Words that usually signal an insult or swearing. This is a friendly nudge before posting, not a filter:
// posts still go up right away, and reports plus staff review catch the rest.
const UNKIND = [
  "stupid", "idiot", "dumb", "loser", "shut up", "ugly", "hate you", "trash", "pathetic", "worthless",
  "fuck", "shit", "bitch", "asshole", "bastard", "retard",
];

export function unkindWordsIn(text) {
  const t = text.toLowerCase();
  return UNKIND.filter((w) => new RegExp(`\\b${w.replace(" ", "\\s+")}`, "i").test(t));
}

// Everything worth a second look before something goes on the wall
export function checkBeforePosting(text) {
  const notes = [];
  const info = personalInfoIn(text);
  if (info.length) notes.push(`It looks like it has ${info.join(" and ")}. Everyone in your cohort will see it.`);
  if (unkindWordsIn(text).length) notes.push("Some words might come across as hurtful. Keep the wall kind and respectful.");
  return notes;
}

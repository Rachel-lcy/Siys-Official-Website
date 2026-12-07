// Program facts shown on the home page. Update these each cohort.
// CONFIRM WITH SIYS: the date below comes from the demo events (Winter cohort kick-off).
export const NEXT_COHORT = {
  name: "Winter cohort",
  starts: "2027-01-14",
};

export function cohortStartLabel() {
  return new Date(`${NEXT_COHORT.starts}T12:00:00`).toLocaleDateString("en-CA", { month: "long", day: "numeric" });
}

// Short label for an application's program, used in the staff dashboard tags and filter.
// Works for old ("5-Day Intensive ...") and new ("Dream It · Plan It · Build It: 5-Day ...") values.
export function shortProgram(p = "") {
  if (p.includes("Financial")) return "Financial & AI";
  if (p.includes("5-Day")) return "5-Day";
  return "5-Week";
}

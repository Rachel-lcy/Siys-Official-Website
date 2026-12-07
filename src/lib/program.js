// Program facts shown on the home page. Update these each cohort.
// CONFIRM WITH SIYS: the date below comes from the demo events (Winter cohort kick-off).
export const NEXT_COHORT = {
  name: "Winter cohort",
  starts: "2027-01-14",
};

export function cohortStartLabel() {
  return new Date(`${NEXT_COHORT.starts}T12:00:00`).toLocaleDateString("en-CA", { month: "long", day: "numeric" });
}

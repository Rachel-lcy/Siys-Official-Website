import { redirect } from "next/navigation";

// Mentors sign in from the Staff tab. Keep this address working for old links.
export default function MentorLoginPage() {
  redirect("/login/staff");
}

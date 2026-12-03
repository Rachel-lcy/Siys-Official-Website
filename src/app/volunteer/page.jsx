import { FormPage } from "@/components/FormPage";
import { VolunteerForm } from "./VolunteerForm";
import { Footer } from "@/components/Shared";
import mentorSession from "@/assets/photos/mentor-session.webp";

export const metadata = { title: "Volunteer | SIYS" };

export default function VolunteerPage() {
  return (
    <>
      <FormPage
        bold="Become a"
        italic="mentor"
        intro="Share your experience with Alberta's next generation of founders. Mentors, workshop helpers and event volunteers all make the program possible."
        points={[
          "Meet with one youth each week",
          "Join mock pitch panels",
          "Help at graduation showcases",
        ]}
        proof={{
          photo: mentorSession,
          caption: "Real mentor sessions",
          stats: [
            { value: "650+", label: "Youth reached" },
            { value: "450+", label: "Graduates" },
            { value: "98%", label: "Positive mindset change" },
          ],
        }}
      >
        <VolunteerForm />
      </FormPage>
      <Footer />
    </>
  );
}

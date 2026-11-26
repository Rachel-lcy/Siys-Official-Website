import { FormPage } from "@/components/FormPage";
import { VolunteerForm } from "./VolunteerForm";

export const metadata = { title: "Volunteer | SIYS" };

export default function VolunteerPage() {
  return (
    <FormPage
      bold="Become a"
      italic="mentor"
      intro="Share your experience with Alberta's next generation of founders. Mentors, facilitators and pitch judges all make the program possible."
      points={["Meet with one youth each week", "Join mock pitch panels", "Help at graduation showcases"]}
    >
      <VolunteerForm />
    </FormPage>
  );
}

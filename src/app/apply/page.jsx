import { FormPage } from "@/components/FormPage";
import { ApplyForm } from "./ApplyForm";
import { Footer } from "@/components/Shared";
import youthWorkshop from "@/assets/photos/youth-workshop.webp";

export const metadata = { title: "Apply | SIYS" };

export default function ApplyPage() {
  return (
    <>
      <FormPage
        bold="Join a"
        italic="program"
        intro="Dream It · Plan It · Build It is a free program for youth ages 14 to 25. Take it over 5 weeks or as a 5-day intensive. Apply below and our team will be in touch."
        points={["Entrepreneurial skillsets", "Mentorship", "Confidence", "Community", "Sense of belonging"]}
      caps
      image={youthWorkshop}
        steps={[
          {
            title: "Apply",
            text: "Fill in this form. It takes about 2 minutes.",
          },
          {
            title: "We call you",
            text: "Our team reaches out to answer your questions.",
          },
          {
            title: "Start your program",
            text: "Join the 5-week or 5-day format that fits you.",
          },
        ]}
      >
        <ApplyForm />
      </FormPage>
      <Footer />
    </>
  );
}

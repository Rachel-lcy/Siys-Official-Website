import { FormPage } from "@/components/FormPage";
import { ApplyForm } from "./ApplyForm";

export const metadata = { title: "Apply | SIYS" };

export default function ApplyPage() {
  return (
    <FormPage
      bold="Join a"
      italic="program"
      intro="Dream It · Plan It · Build It is a free 5-week program for youth ages 14 to 25. Apply below and our team will be in touch."
      points={["100% tuition-free", "One-on-one mentor", "Graduate with a real pitch"]}
    >
      <ApplyForm />
    </FormPage>
  );
}

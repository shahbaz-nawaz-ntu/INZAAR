import BackToTop from "@/app/backToTop";
import AssignmentsPage from "@/components/pages/AssignmentsPage";

export const metadata = {
  title:
    "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const AssignmentsLayout = () => {
  return (
    <>
      <AssignmentsPage />

      <BackToTop />
    </>
  );
};

export default AssignmentsLayout;

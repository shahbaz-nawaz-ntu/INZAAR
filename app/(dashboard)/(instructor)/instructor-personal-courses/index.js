import BackToTop from "@/app/backToTop";
import PersonalCoursesPage from "@/components/pages/PersonalCoursesPage";

export const metadata = {
  title:
    "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const PersonalCoursesLayout = () => {
  return (
    <>
      <PersonalCoursesPage />
      <BackToTop />
    </>
  );
};

export default PersonalCoursesLayout;

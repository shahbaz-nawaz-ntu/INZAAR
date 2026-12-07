import BackToTop from "@/app/backToTop";
import CourseMasonryLayout from "./index";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const CourseMasonryPage = () => {
  return (
    <>
      <CourseMasonryLayout />

      <BackToTop />
    </>
  );
};

export default CourseMasonryPage;

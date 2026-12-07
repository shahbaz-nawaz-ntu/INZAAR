import BackToTop from "@/app/backToTop";
// import TeacherPage from "./(become-a-teacher)";
import Volunteer from "./(Volunteer)";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};
const VolunteerLayout = () => {
  return (
    <>
      <Volunteer />

      <BackToTop /> 
    </>
  );
};

export default VolunteerLayout;

import BackToTop from "@/app/backToTop";
import Reset from "./(ResetPassword)";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const resetP = () => {
  return (
    <>
    <Reset/>
      <BackToTop />
    </>
  );
};

export default resetP;
import BackToTop from "@/app/backToTop";
import Forgot from "./(ForgotPassword)";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const Password = () => {
  return (
    <>
      <Forgot/>
      <BackToTop />
    </>
  );
};

export default Password;
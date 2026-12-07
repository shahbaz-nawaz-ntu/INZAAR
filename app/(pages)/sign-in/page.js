import BackToTop from "@/app/backToTop";
import Signin from "./(Sign-in)";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};
const SigninLayout = () => {
  return (
    <>
      <Signin/>
      <BackToTop />
    </>
  );
};

export default SigninLayout;
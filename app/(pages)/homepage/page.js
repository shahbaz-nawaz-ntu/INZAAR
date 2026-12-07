import BackToTop from "@/app/backToTop";
import Homepage from "./(Home)page";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const LoginLayout = () => {
  return (
    <>
      <Homepage/>
      <BackToTop />
    </>
  );
};

export default LoginLayout;
 
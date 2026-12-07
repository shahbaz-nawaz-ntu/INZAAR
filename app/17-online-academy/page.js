import BackToTop from "../backToTop";
import OnlineAcademyPage from "./(online-academy)";
import { getAllPostsMeta } from "@/mdx";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const OnlineAcademyLayout = async () => {
  const blog = await getAllPostsMeta();
  return (
    <>
      <OnlineAcademyPage getAllBlogs={blog} />
      <BackToTop />
    </>
  );
};

export default OnlineAcademyLayout;

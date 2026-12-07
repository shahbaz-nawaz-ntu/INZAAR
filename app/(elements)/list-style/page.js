import BackToTop from "@/app/backToTop";
import ListStylePage from "./(list-style)";

export const metadata = {
  title: "Inzaar Educational System",
  description: "Online Courses & Education NEXTJS14 Template",
};

const ListStyleLayout = () => {
  return (
    <>
      <ListStylePage />
      <BackToTop />
    </>
  );
};

export default ListStyleLayout;

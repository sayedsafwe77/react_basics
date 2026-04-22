import { Outlet } from "react-router";
import Footer from "../sections/Footer";
import Header from "../sections/Header";

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet></Outlet>
      <Footer />
    </>
  );
}

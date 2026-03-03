import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import StickyFooter from "../Components/StickyFooter";

const Layout = () => {
  return (
    <>
      {/* FIXED HEADER */}
      <Header />

      {/* PAGE CONTENT */}
      <main
        className="
          pt-16 md:pt-20
          pb-16 md:pb-20
          min-h-screen
        "
      >
        <Outlet />
      </main>

      {/* FIXED FOOTER */}
      <StickyFooter />
    </>
  );
};

export default Layout;

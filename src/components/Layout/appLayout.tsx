import { useState, useEffect } from "react";
import { NavbarDesktop } from "./navbarDesktop";
import { NavbarMobile } from "./navbarMobile";
import { Outlet } from "react-router-dom";

export const AppLayout = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();

    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  return (
    <>
      {isMobile ? (
        <>
          <main>
            <Outlet />
          </main>
          <header>
            <NavbarMobile />
          </header>
        </>
      ) : (
        <>
          <header>
            <NavbarDesktop />
          </header>
          <main>
            <Outlet />
          </main>
        </>
      )}
    </>
  );
};

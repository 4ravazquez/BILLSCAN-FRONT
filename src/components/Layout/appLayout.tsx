import { Outlet } from "react-router-dom";
import { NavbarMobile } from "./navbarMobile";

export const AppLayout = () => {
  return (
    <>
      <Outlet />
      <header>
        <NavbarMobile />
      </header>
    </>
  );
};

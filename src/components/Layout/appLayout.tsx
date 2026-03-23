import { Outlet } from "react-router-dom";
import { NavbarMobile } from "./navbarMobile";

{
  /*Crear Hook para identificar mobil u ordenador
  
  Ordenador:

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
  */
}

export const AppLayout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <header>
        <NavbarMobile />
      </header>
    </>
  );
};

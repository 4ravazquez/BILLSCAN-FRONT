import { Outlet } from "react-router-dom";

export const AppLayout = () => {
  return (
    <>
      <Outlet />
      <header></header>
    </>
  );
};

// Esto es versión Móvil

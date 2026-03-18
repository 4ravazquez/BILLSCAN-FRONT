import { Outlet } from "react-router-dom";

export const AppLayout = () => {
  return (
    <>
      <header></header>
      <Outlet />
      <div>
        <p>BillScan - Barcode Billing System</p>
      </div>
    </>
  );
};

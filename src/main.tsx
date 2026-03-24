import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { Albaranes } from "./pages/albaranes";
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/albaranes" element={<Albaranes />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

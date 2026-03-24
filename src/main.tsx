import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { Albaranes } from "./pages/albaranes";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/albaranes" element={<Albaranes />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

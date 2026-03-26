import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { ProductsPage } from "./pages/products/productsPage";
import "bootstrap/dist/css/bootstrap.min.css";
import { ProductDetail } from "./pages/products/productDetailPage";
import { CreateProduct } from "./pages/products/productNew";
import "./index.css";
import { AppLayout } from "./components/Layout/appLayout";
import { Albaranes } from "./pages/albaranes";
import "bootstrap/dist/css/bootstrap.min.css";
import { AlbaranDetail } from "./pages/albaranDetail";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products/create" element={<CreateProduct />} />
          <Route path="/albaranes" element={<Albaranes />} />
          <Route path="/albaranes/:id" element={<AlbaranDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { ProductsPage } from "./pages/products/productsPage";
import "bootstrap/dist/css/bootstrap.min.css";
import { ProductDetail } from "./pages/products/productDetailPage";
import "./index.css";
import { AppLayout } from "./components/Layout/appLayout";
import { Albaranes } from "./pages/albaranes";
import "bootstrap/dist/css/bootstrap.min.css";
import { AlbaranDetail } from "./pages/albaranDetail";
import { NewAlbaran } from "./pages/newAlbaran";
import { Home } from "./pages/home";
import { Dashboard } from "./pages/dashboard";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard albaranes={[]} />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/products/:id"
            element={<ProductDetail isCreatePage={false} />}
          />
          <Route
            path="/products/create"
            element={<ProductDetail isCreatePage={true} />}
          />
          <Route path="/albaranes" element={<Albaranes />} />
          <Route
            path="/albaranes/:id"
            element={<AlbaranDetail products={[]} />}
          />
          <Route path="/albaranes/create" element={<NewAlbaran />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

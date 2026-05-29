import type { ProductType } from "../types/productApiTypes";

export class Product {
  async getAllProducts() {
    const token = localStorage.getItem("token");
    const fetchProducts = await fetch("http://localhost:8000/api/products", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (fetchProducts.ok) {
      const data = await fetchProducts.json();
      return data;
    }

    return [];
  }

  async getProduct(id: string): Promise<ProductType | null> {
    const token = localStorage.getItem("token");

    const fetchProduct = await fetch(
      `http://localhost:8000/api/products/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!fetchProduct.ok) return null;

    return await fetchProduct.json();
  }

  async getProductByBarcode(barcode: string): Promise<ProductType | null> {
    const token = localStorage.getItem("token");

    const getByBarcode = await fetch(
      `http://localhost:8000/api/productos/barcode/${barcode}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!getByBarcode.ok) return null;

    return await getByBarcode.json();
  }

  async createProduct(data: FormData) {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:8000/api/products", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: data,
    });

    if (!response.ok) {
      throw new Error("Error creando producto");
    }

    return await response.json();
  }

  async updateProduct(id: string, data: FormData) {
    const token = localStorage.getItem("token");

    const updateProduct = await fetch(
      `http://localhost:8000/api/products/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      },
    );

    if (!updateProduct.ok) {
      throw new Error("Error actualizando producto");
    }

    return await updateProduct.json();
  }

  async deleteProduct(id: string) {
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:8000/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Error eliminando producto");
    }

    return true;
  }
}

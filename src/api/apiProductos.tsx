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
}

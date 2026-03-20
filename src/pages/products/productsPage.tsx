import { useEffect, useState } from "react";
import { ProductTable } from "../../components/products/table";
import { Product } from "../../api/apiProductos";
import type { ProductType } from "../../types/productApiTypes";

export const ProductsPage = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const productService = new Product();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await productService.getAllProducts();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Productos</h1>
      <div>
        <div>{/*Indicador productos*/}</div>
        <div>{/*Botones*/}</div>
      </div>
      <ProductTable products={products} />
    </div>
  );
};

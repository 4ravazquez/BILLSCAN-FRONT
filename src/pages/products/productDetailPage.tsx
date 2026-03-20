import { useParams, useEffect } from "react-router";
import type { ProductType } from "../../types/productApiTypes";
import { Product } from "../../api/apiProductos";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product: ProductType = Product.find((p) => p.id === id);

  if (!product) {
    return (
      <>
        <p>Producto no encontrado.</p>
      </>
    );
  }

  return (
    <>
      <a href="/products">&lt; Volver a Productos</a>
      <div>
        <h1>{product.name}</h1>
        <div>{/*Botones*/}</div>
      </div>
    </>
  );
};

export default ProductDetail;

import { useEffect, useState } from "react";
import { ProductTable } from "../../components/products/table";
import { Product } from "../../api/apiProductos";
import type { ProductType } from "../../types/productApiTypes";
import { Col, Container, Row } from "react-bootstrap";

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
    <Container className="py-5">
      <Row>
        <Col xs={4}>
          <h1>Productos</h1>
          <p>{/* */} Productos</p>
        </Col>
        <Col xs={8}>
          <div>{/*Botones*/}</div>
        </Col>
      </Row>
      <Row>
        <Col xs={12}>
          <ProductTable products={products} />
        </Col>
      </Row>
    </Container>
  );
};

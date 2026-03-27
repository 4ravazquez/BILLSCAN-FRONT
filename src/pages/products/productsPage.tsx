import { useEffect, useState } from "react";
import { ProductTable } from "../../components/products/table";
import { Product } from "../../api/apiProductos";
import type { ProductType } from "../../types/productApiTypes";
import { Col, Container, Row } from "react-bootstrap";
import { ProductTableMobile } from "../../components/products/tableMobile";

export const ProductsPage = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const productService = new Product();
  const [loading, setLoading] = useState<boolean>(true);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();

    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await productService.getAllProducts();
      setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <>
      {loading || products === null ? (
        <p>Productos no encontrados</p>
      ) : (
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
              {isMobile ? (
                <ProductTableMobile products={products} />
              ) : (
                <ProductTable products={products} />
              )}
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
};

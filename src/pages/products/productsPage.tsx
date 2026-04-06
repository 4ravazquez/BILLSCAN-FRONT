import "./productsPage.css";
import { useEffect, useState } from "react";
import { ProductTable } from "../../components/products/table";
import { Product } from "../../api/apiProductos";
import type { ProductType } from "../../types/productApiTypes";
import { Col, Container, Row, Pagination, Form, Button } from "react-bootstrap";
import { ProductTableMobile } from "../../components/products/tableMobile";
import { FaPlus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export const ProductsPage = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const productService = new Product();
  const [loading, setLoading] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  // SearchBar
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Paginación
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const renderPaginationItems = () => {
    const items = [];
    const maxVisible = 1; // páginas alrededor de la actual

    const startPage = Math.max(2, currentPage - maxVisible);
    const endPage = Math.min(totalPages - 1, currentPage + maxVisible);

    // Página 1
    items.push(
      <Pagination.Item
        key={1}
        active={currentPage === 1}
        onClick={() => setCurrentPage(1)}
      >
        1
      </Pagination.Item>,
    );

    // Ellipsis inicial
    if (startPage > 2) {
      items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
    }

    // Páginas centrales
    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <Pagination.Item
          key={i}
          active={currentPage === i}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </Pagination.Item>,
      );
    }

    // Ellipsis final
    if (endPage < totalPages - 1) {
      items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
    }

    // Última página
    if (totalPages > 1) {
      items.push(
        <Pagination.Item
          key={totalPages}
          active={currentPage === totalPages}
          onClick={() => setCurrentPage(totalPages)}
        >
          {totalPages}
        </Pagination.Item>,
      );
    }

    return items;
  };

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

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, products]);

  return (
    <>
      {loading || products === null ? (
        <p>Productos no encontrados</p>
      ) : (
        <Container className="py-5">
          <Row>
            <Col
              xs={12}
              md={6}
              className="d-flex flex-column justify-content-end"
            >
              <h1>Productos</h1>
              <p>
                Mostrando {currentProducts.length} de {filteredProducts.length}{" "}
                Productos
              </p>
            </Col>
            <Col
              xs={12}
              md={6}
              className="d-flex justify-content-end align-items-end mt-2 mt-md-0 gap-2 flex-wrap"
            >
              <Form.Control
                type="text"
                placeholder="🔍︎  Buscar producto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-auto mb-3 border-0"
                style={{ maxWidth: "50%" }}
              />
              <Button
                variant="dark"
                size="sm"
                className="d-inline-block h-auto mb-3 px-2 py-2 border-0"
                onClick={() => {
                  navigate("/products/create");
                }}
              >
                <FaPlus /> Producto
              </Button>
            </Col>
          </Row>
          <Row>
            <Col xs={12}>
              {isMobile ? (
                <ProductTableMobile products={currentProducts} />
              ) : (
                <ProductTable products={currentProducts} />
              )}
            </Col>
          </Row>
          <Row className="mt-4">
            <Col
              xs={12}
              className="d-flex flex-wrap justify-content-between align-items-center"
            >
              <span>
                Página {currentPage} de {totalPages}
              </span>
              <Pagination>
                <Pagination.First onClick={() => setCurrentPage(1)} />

                <Pagination.Prev
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                />

                {renderPaginationItems()}

                <Pagination.Next
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                />

                <Pagination.Last onClick={() => setCurrentPage(totalPages)} />
              </Pagination>
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
};

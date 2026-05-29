import { Col, Container, Row, Pagination, Form } from "react-bootstrap";
import { AlbaranesTable } from "../components/Albaranes/AlbaranesTable";
import type { AlbaranesType } from "../types/albaranesApiTypes";
import { Albaran } from "../api/apiAlbaranes";
import { AlbaranesTableMobile } from "../components/Albaranes/AlbaranesTableMobile";
import { useEffect, useState } from "react";
import { NewAlbaranButton } from "../components/Albaranes/NewAlbaranButton";

export const Albaranes = () => {
  const [albaranes, setAlbaranes] = useState<AlbaranesType[]>([]);
  const albaranesApi = new Albaran();
  const [loading, setLoading] = useState<boolean>(true);

  const [isMobile, setIsMobile] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredAlbaranes = albaranes.filter((albaran) => {
    const term = searchTerm.toLowerCase();

    return (
      albaran.empresa.name?.toLowerCase().includes(term) ||
      albaran.bill_number?.toString().toLowerCase().includes(term)
    );
  });

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentAlbaranes = filteredAlbaranes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredAlbaranes.length / itemsPerPage);

  const renderPaginationItems = () => {
    const items = [];
    const maxVisible = 1;

    const startPage = Math.max(2, currentPage - maxVisible);
    const endPage = Math.min(totalPages - 1, currentPage + maxVisible);

    items.push(
      <Pagination.Item
        key={1}
        active={currentPage === 1}
        onClick={() => setCurrentPage(1)}
      >
        1
      </Pagination.Item>,
    );

    if (startPage > 2) {
      items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
    }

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

    if (endPage < totalPages - 1) {
      items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
    }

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
    const fetchAlbaranes = async () => {
      const data = await albaranesApi.getAllAlbaranes();
      setAlbaranes(data);
      setLoading(false);
    };

    fetchAlbaranes();
  }, []);

  // 🔄 Reset página al buscar
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, albaranes]);

  return (
    <>
      {loading || albaranes === null ? (
        <p>Productos no encontrados</p>
      ) : (
        <Container className="py-5">
          <Row>
            <Col
              xs={12}
              md={6}
              className="d-flex flex-column justify-content-end"
            >
              <h1>Albaranes</h1>
              <p>
                Mostrando {currentAlbaranes.length} de{" "}
                {filteredAlbaranes.length} Albaranes
              </p>
            </Col>
            <Col
              xs={12}
              md={6}
              className="d-flex justify-content-end align-items-end gap-2 flex-wrap"
            >
              <Form.Control
                type="text"
                placeholder="🔍︎ Empresa o albaran..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-auto mb-3 border-0"
                style={{ maxWidth: "50%" }}
              />
              <NewAlbaranButton className="h-auto mb-3 px-2 py-2 border-0" />
            </Col>
          </Row>
          <Row>
            <Col xs={12}>
              {isMobile ? (
                <AlbaranesTableMobile albaranes={currentAlbaranes} />
              ) : (
                <AlbaranesTable albaranes={currentAlbaranes} />
              )}
            </Col>
          </Row>
          <Row className="mt-4">
            <Col className="d-flex justify-content-between align-items-center flex-wrap">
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

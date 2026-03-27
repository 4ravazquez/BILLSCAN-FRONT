import { Col, Container, Row } from "react-bootstrap";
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

  return (
    <>
      {loading || albaranes === null ? (
        <p>Productos no encontrados</p>
      ) : (
        <Container className="py-5">
          <Row>
            <Col xs={4} className="d-flex flex-column justify-content-end">
              <h1>Albaranes</h1>
              <p>{/*n*/} Albaranes</p>
            </Col>
            <Col xs={8} className="d-flex justify-content-end align-items-end">
              <NewAlbaranButton />
            </Col>
          </Row>
          <Row>
            <Col xs={12}>
              {isMobile ? (
                <AlbaranesTableMobile albaranes={albaranes} />
              ) : (
                <AlbaranesTable albaranes={albaranes} />
              )}
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
};

import "./albaranDetail.css";
import { Container, Row, Col, Button, Form, Table } from "react-bootstrap";
import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import type { AlbaranesType } from "../types/albaranesApiTypes";
import { Albaran } from "../api/apiAlbaranes";
import { IoChevronBack } from "react-icons/io5";
import { EditButton } from "../components/productDetail/EditButton";
import { DeleteButton } from "../components/products/DeleteButton";
import { SaveButton } from "../components/productDetail/SaveButton";
import { CancelButton } from "../components/productDetail/CancelButton";

export const AlbaranDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [albaran, setAlbaran] = useState<AlbaranesType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const albaranApi = new Albaran();

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchAlbaran = async () => {
      const albaran = await albaranApi.getAlbaran();
      setAlbaran(albaran);
      setLoading(false);
    };

    fetchAlbaran();
  }, [id]);

  return (
    <>
      {loading || albaran === null ? (
        <p>Productos no encontrados</p>
      ) : (
        <>
          <Container className="py-5 mb-1">
            <Row>
              <Col
                xs={12}
                className="d-flex justify-content-between flex-wrap gap-2"
              >
                <div>
                  {!isEditing ? (
                    <>
                      <Button variant="secondary" size="sm">
                        Download
                      </Button>
                      <EditButton onClick={() => setIsEditing(true)} />
                      <DeleteButton />
                    </>
                  ) : (
                    <>
                      <SaveButton onClick={() => setIsEditing(false)} />
                      <CancelButton onClick={() => setIsEditing(false)} />
                    </>
                  )}
                </div>
              </Col>
            </Row>
          </Container>
          <Container className="mb-5">
            {/* Back link */}
            <Row className="mb-4">
              <Col xs={12}>
                <Link to="/albaranes" className="back-link">
                  <IoChevronBack /> Volver a Albaranes
                </Link>
              </Col>
            </Row>

            {/* Info empresas*/}
            <Row className="mb-4">
              <Col xs={12} md={6}>
                <div>
                  <Table responsive>
                    <thead className="table-dark">
                      <tr>
                        <th
                          style={{
                            borderTopLeftRadius: "0.625rem",
                          }}
                        >
                          Nº Albaran
                        </th>
                        <th
                          style={{
                            borderTopRightRadius: "0.625rem",
                          }}
                        >
                          Fecha
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th>{albaran.billNumber}</th>
                        <th>{albaran.date.toISOString().split("T")[0]}</th>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </Col>
            </Row>
          </Container>
        </>
      )}
    </>
  );
};

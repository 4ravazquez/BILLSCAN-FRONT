import "./albaranDetail.css";
import { Container, Row, Col, Button, Form, Table } from "react-bootstrap";
import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import type { AlbaranesType } from "../types/albaranesApiTypes";
import { Albaran } from "../api/apiAlbaranes";
import { IoChevronBack } from "react-icons/io5";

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
          <Container className="py-5 mb-5">
            <Row className="mb-3">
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
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="me-2"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit
                      </Button>
                      <Button variant="danger" size="sm">
                        Delete
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="success"
                        size="sm"
                        className="me-2"
                        onClick={() => setIsEditing(false)}
                      >
                        Save
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setIsEditing(false)}
                      >
                        Cancel
                      </Button>
                    </>
                  )}
                </div>
              </Col>
            </Row>
          </Container>
          <Container className="py-5 mb-5">
            {/* Back link */}
            <Row className="mb-4">
              <Col xs={12}>
                <Link to="/albaranes" className="back-link">
                  <IoChevronBack /> Volver a Productos
                </Link>
              </Col>
            </Row>

            {/* Info empresas*/}
            <Row className="mb-4">
              <Col xs={12} md={6}>
                <div>
                  <img
                    src="../assets/images/codigo-de-barras.png"
                    alt="billscan logo"
                  ></img>
                  <span>BillScan</span>
                </div>
                <div style={{ textAlign: "center" }}>
                  <p>
                    <span>BillScan S.L.</span>
                    <br />
                    <span>C/ Lorem Ipsum, 17 (48511) Madrid</span>
                    <br />
                    <span>Tlf: 94 999 99 99</span>
                    <br />
                    <span>billscan@billscan.com</span>
                    <br />
                    <span>www.billscan.com</span>
                  </p>
                </div>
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
              <Col xs={12} md={6}>
                {isEditing ? (
                  <Form.Control type="text" value={albaran.enterprise} />
                ) : (
                  <p>{albaran.enterprise}</p>
                )}
              </Col>
            </Row>
          </Container>
        </>
      )}
    </>
  );
};

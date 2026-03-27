import { Container, Row, Col, Table } from "react-bootstrap";
import { Link } from "react-router";
import { IoChevronBack } from "react-icons/io5";
import { SaveButton } from "../components/productDetail/SaveButton";
import { StartScanningButton } from "../components/Albaranes/StartScanningButton";

export const NewAlbaran: React.FC = () => {
  return (
    <>
      <Container className="py-4">
        <Row className="mb-4">
          <Col xs={12}>
            <Link to="/albaranes" className="back-link">
              <IoChevronBack /> Volver a Albaranes
            </Link>
          </Col>
        </Row>
      </Container>
      <Container className="bg-white rounded p-5">
        <Container className="mb-5">
          <Row className="mb-4">
            <Col xs={8} md={6}>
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
                    <th>
                      <span>BILL-001</span>
                    </th>
                    <th>
                      <span>05-09-1999</span>
                    </th>
                  </tr>
                </tbody>
              </Table>
            </Col>
            <Col d-flex justify-content-end>
              <StartScanningButton />
            </Col>
          </Row>
          <Row>
            <Col xs={12}>{/*<AlbaranDetailTable />*/}</Col>
          </Row>
          <Row>
            <Col
              xs={12}
              className="d-flex justify-content-between flex-wrap gap-2 flex-row-reverse"
            >
              <div>
                <SaveButton />
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
    </>
  );
};

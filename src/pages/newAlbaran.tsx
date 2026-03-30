import { Container, Row, Col, Table, Button } from "react-bootstrap";
import { Link } from "react-router";
import { IoChevronBack } from "react-icons/io5";
import { SaveButton } from "../components/productDetail/SaveButton";
import { StartScanningButton } from "../components/Albaranes/StartScanningButton";
import { useState } from "react";
import type { ProductType } from "../types/productApiTypes";
import { BarScan } from "../components/BarScan";
import { PiBarcodeBold } from "react-icons/pi";

export const NewAlbaran: React.FC = () => {
  const [productos, setProductos] = useState([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const agregarProducto = (newProduct) => {
    setProductos([...productos, newProduct]);
  };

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
          </Row>
          <Row>{isCameraOpen ? <BarScan /> : <></>}</Row>
          <Row>
            <Col xs={12} className="d-flex flex-row-reverse">
              <Button
                variant="dark"
                size="sm"
                className="me-2"
                onClick={() => {
                  setIsCameraOpen(true);
                }}
              >
                <PiBarcodeBold /> Start Scanning
              </Button>
            </Col>
          </Row>
          <Row>
            <Col xs={12}>
              <Table responsive table-borderless hover className="my-3">
                <thead className="table-dark">
                  <tr>
                    <th
                      style={{
                        borderTopLeftRadius: "0.625rem",
                      }}
                    >
                      Cod.
                    </th>
                    <th>Producto</th>
                    <th>Ud.</th>
                    <th>Precio</th>
                    <th
                      style={{
                        borderTopRightRadius: "0.625rem",
                      }}
                    >
                      Importe
                    </th>
                  </tr>
                </thead>
                <tbody className="align-middle">
                  {productos.map((producto) => (
                    <tr key={producto.id}>
                      <td>{producto.barcode}</td>
                      <td>{producto.name}</td>
                      <td>{producto.unidad}</td>
                      <td>{producto.price} €</td>
                      <td>
                        {producto.price} * {producto.quantity}€
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Col>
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

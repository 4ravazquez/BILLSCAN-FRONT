import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import { IoChevronBack } from "react-icons/io5";
import { useEffect, useState } from "react";
import { BarScan } from "../components/BarScan";
import { PiBarcodeBold } from "react-icons/pi";
import type { ProductType } from "../types/productApiTypes";
import { faker } from "@faker-js/faker";
import { BotonGuardarAlbaran } from "../components/Albaranes/BotonGuardarAlbaran";

export const NewAlbaran: React.FC = () => {
  const [productos, setProductos] = useState<ProductType[]>([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();

    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  // modales
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showNoExiste, setShowNoExiste] = useState(false);

  // producto temporal
  const [barcodeActual, setBarcodeActual] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState("");

  // Simulación base de datos
  const fakeDB = [
    { id: 1, barcode: "123", name: "Coca Cola", price: 2 },
    { id: 2, barcode: "456", name: "Pan", price: 1 },
  ];

  const handleScan = (barcode: string) => {
    try {
      const producto = fakeDB.find((p) => p.barcode === barcode);

      if (producto) {
        agregarProducto(producto);
        setShowSuccess(true);
      } else {
        setBarcodeActual(barcode);
        setShowNoExiste(true);
      }
    } catch (e) {
      setShowError(true);
    }
  };

  // Agregar producto
  const agregarProducto = (newProduct: Partial<ProductType>) => {
    const existe = productos.find((p) => p.id === newProduct.id);

    if (existe) {
      setProductos(
        productos.map((p) =>
          p.id === newProduct.id
            ? { ...p, quantity: (p.quantity || 0) + 1 }
            : p,
        ),
      );
    } else {
      setProductos([
        ...productos,
        { ...newProduct, quantity: 1 } as ProductType,
      ]);
    }
  };

  // Crear producto si no existe
  const crearProducto = () => {
    const nuevo: Partial<ProductType> = {
      id: faker.string.uuid(),
      barcode: barcodeActual,
      name: nuevoNombre,
      price: 0,
    };

    agregarProducto(nuevo);
    setShowNoExiste(false);
    setNuevoNombre("");
    setShowSuccess(true);
  };

  const handleGuardarAlbaran = () => {
    navigate("/albaranes");
  };

  return (
    <>
      <Container className="py-4 pe-0">
        <Row className="mt-2 mb-3">
          <Col xs={12}>
            <Link to="/albaranes" className="back-link">
              <IoChevronBack /> Volver a Albaranes
            </Link>
          </Col>
        </Row>
        <Row className="m-0">
          <Col xs={12} className="d-flex flex-row-reverse pe-0">
            <BotonGuardarAlbaran onClick={handleGuardarAlbaran} />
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
      </Container>
      <Container className="bg-white rounded p-5">
        <Container className="mb-5">
          <Row className="mb-4">
            <Col xs={10} md={6}>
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
          <Row>
            <Col xs={12}>
              {!isMobile ? (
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
                        <td>{producto.quantity}</td>
                        <td>{producto.price} €</td>
                        <td>{producto.price * producto.quantity} €</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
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
                      <th>Ud.</th>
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
                        <td>{producto.quantity}</td>
                        <td>{producto.price * producto.quantity} €</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Col>
          </Row>
          <Row>
            <Col
              xs={12}
              className="d-flex justify-content-between flex-wrap gap-2 flex-row-reverse"
            >
              <div></div>
            </Col>
          </Row>
          {/* ✅ MODAL SUCCESS */}
          <Modal show={showSuccess} onHide={() => setShowSuccess(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Producto añadido</Modal.Title>
            </Modal.Header>
            <Modal.Body>El producto se ha añadido correctamente.</Modal.Body>
          </Modal>

          {/* ❌ MODAL ERROR */}
          <Modal show={showError} onHide={() => setShowError(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Error</Modal.Title>
            </Modal.Header>
            <Modal.Body>Ha ocurrido un error al escanear.</Modal.Body>
          </Modal>

          {/* 🆕 MODAL CREAR PRODUCTO */}
          <Modal show={showNoExiste} onHide={() => setShowNoExiste(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Producto no existe</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p>¿Deseas crear este producto?</p>
              <Form.Control
                type="text"
                placeholder="Nombre del producto"
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
              />
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="secondary"
                onClick={() => setShowNoExiste(false)}
              >
                Cancelar
              </Button>
              <Button variant="primary" onClick={crearProducto}>
                Crear y añadir
              </Button>
            </Modal.Footer>
          </Modal>
        </Container>
      </Container>
      <Modal
        show={isCameraOpen}
        onHide={() => setIsCameraOpen(false)}
        backdrop="static"
      >
        <Modal.Header className="p-1">
          <Button
            className="p-0 borderless"
            onClick={() => setIsCameraOpen(false)}
          >
            Cancelar
          </Button>
        </Modal.Header>
        <Modal.Body className="p-0 m-0">
          {isCameraOpen && <BarScan onScan={handleScan} />}
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          Escanéa el código de barras
        </Modal.Footer>
      </Modal>
    </>
  );
};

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
/* import { faker } from "@faker-js/faker"; */
import { BotonGuardarAlbaran } from "../components/Albaranes/BotonGuardarAlbaran";
import type { LineaAlbaranType } from "../types/albaranLineaTypes";
import type { ProductType } from "../types/productApiTypes";

import { Product } from "../api/apiProductos";
import { Albaran } from "../api/apiAlbaranes";
import { AlbaranLinea } from "../api/apiAlbaranLineas";

export const NewAlbaran: React.FC = () => {
  const productApi = new Product();
  const albaranApi = new Albaran();
  const albaranLineaApi = new AlbaranLinea();

  const navigate = useNavigate();

  // ===== STATE =====
  const [billNumber, setBillNumber] = useState("");
  const [lineas, setLineas] = useState<LineaAlbaranType[]>([]);
  const [albaranId, setAlbaranId] = useState<number | null>(null);

  /*   const [productos, setProductos] = useState<ProductType[]>([]); */
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [barcodeActual, setBarcodeActual] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [newPrice, setNewPrice] = useState("");

  // ===== RESPONSIVE =====

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();

    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  // ===== 1. CREAR ALBARÁN SOLO SI NO EXISTE =====
  const ensureAlbaran = async () => {
    if (albaranId) return albaranId;

    const nuevo = await albaranApi.createAlbaran({
      bill_number: billNumber,
    });

    setAlbaranId(nuevo.id);
    return nuevo.id;
  };

  // ===== 2. SCAN =====
  const handleScan = async (barcode: string) => {
    try {
      const producto = await productApi.getProductByBarcode(barcode);

      if (!producto) {
        setBarcodeActual(barcode);
        setShowNoExiste(true);
        return;
      }

      const id = await ensureAlbaran();

      const linea = await albaranLineaApi.create({
        producto_id: Number(producto.id),
        quantity: 1,
        albaran_id: id,
      });

      setLineas((prev) => {
        const existe = prev.find((l) => l.id === linea.id);

        if (existe) {
          return prev.map((l) => (l.id === linea.id ? linea : l));
        }

        return [...prev, linea];
      });

      setShowSuccess(true);
    } catch {
      setShowError(true);
    }
  };

  // ===== 3. CREAR PRODUCTO =====
  const crearProducto = async () => {
    try {
      const formData = new FormData();

      formData.append("barcode", barcodeActual);
      formData.append("name", nuevoNombre);
      formData.append("price", newPrice);

      await productApi.createProduct(formData);

      setShowNoExiste(false);
      setNuevoNombre("");

      handleScan(barcodeActual);
    } catch {
      setShowError(true);
    }
  };

  // ===== 4. GUARDAR =====
  const handleGuardarAlbaran = () => {
    if (!albaranId) return;
    navigate(`/albaranes/${albaranId}`);
  };

  // modales
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showNoExiste, setShowNoExiste] = useState(false);

  /*  const [barcodeActual, setBarcodeActual] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState(""); */

  /* const fakeDB = [
    { id: 1, barcode: "123", name: "Coca Cola", price: 2 },
    { id: 2, barcode: "456", name: "Pan", price: 1 },
  ]; */

  /*   const handleScan = (barcode: string) => {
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
  }; */

  // Agregar producto
  /* const agregarProducto = (newProduct: Partial<ProductType>) => {
    const existe = productos.find((p) => p.id === newProduct.id);

    if (existe) {
      setProductos(
        productos.map((p) =>
          p.id === newProduct.id
            //? { ...p, quantity: (p.quantity || 0) + 1 }
            : p,
        ),
      );
    } else {
      setProductos([
        ...productos,
        { ...newProduct, quantity: 1 } as ProductType,
      ]);
    }
  }; */

  // Crear producto si no existe
  /* const crearProducto = () => {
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
  }; */

  /*  const handleGuardarAlbaran = () => {
    navigate("/albaranes");
  }; */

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
                      <span>
                        <Form.Group>
                          <Form.Label>Nº Albarán</Form.Label>

                          <Form.Control
                            value={billNumber}
                            onChange={(e) => setBillNumber(e.target.value)}
                            placeholder="BILL-001"
                          />
                        </Form.Group>
                      </span>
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
                    {lineas.map((linea) => (
                      <tr key={linea.id}>
                        <td>{linea.producto.barcode}</td>
                        <td>{linea.producto.name}</td>
                        <td>{linea.quantity}</td>
                        <td>{linea.producto.price} €</td>
                        <td>{linea.importe} €</td>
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
                    {lineas.map((lineas) => (
                      <tr key={lineas.id}>
                        <td>{lineas.producto.barcode}</td>
                        <td>{lineas.quantity}</td>
                        <td>{lineas.importe} €</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Col>
          </Row>
        </Container>
      </Container>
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
          <Form.Control
            type="number"
            placeholder="Precio"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowNoExiste(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={crearProducto}>
            Crear y añadir
          </Button>
        </Modal.Footer>
      </Modal>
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

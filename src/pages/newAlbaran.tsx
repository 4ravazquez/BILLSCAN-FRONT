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
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import { BarScan } from "../components/BarScan";
import { PiBarcodeBold } from "react-icons/pi";
import { BotonGuardarAlbaran } from "../components/Albaranes/BotonGuardarAlbaran";
import type { LineaAlbaranType } from "../types/albaranLineaTypes";

import { Product } from "../api/apiProductos";
import { Albaran } from "../api/apiAlbaranes";
import { AlbaranLinea } from "../api/apiAlbaranLineas";
import { DeleteButtonAlbaranLinea } from "../components/Albaranes/DeleteButtonAlbaranLinea";

export const NewAlbaran: React.FC = () => {
  const productApi = new Product();
  const albaranApi = new Albaran();
  const albaranLineaApi = new AlbaranLinea();

  // ===== STATE =====
  const navigate = useNavigate();

  const [billNumber, setBillNumber] = useState("");
  const [lineas, setLineas] = useState<LineaAlbaranType[]>([]);
  const [albaranId, setAlbaranId] = useState<number | null>(null);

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

  // ===== CREAR ALBARÁN SOLO SI NO EXISTE =====
  const ensureAlbaran = async () => {
    if (albaranId) return albaranId;

    const nuevo = await albaranApi.createAlbaran({
      bill_number: billNumber,
    });

    setAlbaranId(nuevo.id);
    return nuevo.id;
  };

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

  const updateQuantity = async (
    linea: LineaAlbaranType,
    newQuantity: number,
  ) => {
    try {
      if (newQuantity < 1) return;

      const updated = await albaranLineaApi.update(Number(linea.id), {
        producto_id: Number(linea.producto.id),
        quantity: newQuantity,
      });

      setLineas((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    } catch {
      setShowError(true);
    }
  };

  const handleDeleteLinea = async (id: number) => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger",
      },
      buttonsStyling: false,
    });

    const result = await swalWithBootstrapButtons.fire({
      title: "¿Estás seguro?",
      text: "¡No podrás deshacer este cambio!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        await albaranLineaApi.delete(id);

        setLineas((prev) => prev.filter((linea) => Number(linea.id) !== id));

        await swalWithBootstrapButtons.fire({
          title: "Eliminado!",
          text: "Este item ha sido eliminado",
          icon: "success",
        });
      } catch {
        Swal.fire({
          title: "Error",
          text: "No se pudo eliminar la línea",
          icon: "error",
        });
      }
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      await swalWithBootstrapButtons.fire({
        title: "Cancelado",
        text: "No se ha eliminado ninguna línea",
        icon: "error",
      });
    }
  };

  const handleGuardarAlbaran = async () => {
    if (!albaranId) return;

    if (lineas.length === 0) {
      await Swal.fire({
        title: "Albarán vacío",
        text: "Debe haber al menos una línea antes de guardar el albarán.",
        icon: "warning",
      });
      return;
    }

    await Swal.fire({
      title: "Éxito!",
      icon: "success",
      text: "Tus cambios han sido guardados",
      showCloseButton: true,
    });

    navigate(`/albaranes/${albaranId}`);
  };

  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showNoExiste, setShowNoExiste] = useState(false);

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
                        borderTopRightRadius: "0.625rem",
                      }}
                    >
                      Nº Albaran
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
                      <th>Importe</th>
                      <th
                        style={{
                          borderTopRightRadius: "0.625rem",
                        }}
                      >
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="align-middle">
                    {lineas.map((linea) => (
                      <tr key={linea.id}>
                        <td>{linea.producto.barcode}</td>
                        <td>{linea.producto.name}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() =>
                                updateQuantity(linea, linea.quantity - 1)
                              }
                            >
                              -
                            </Button>

                            <span
                              style={{ minWidth: "20px", textAlign: "center" }}
                            >
                              {linea.quantity}
                            </span>

                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() =>
                                updateQuantity(linea, linea.quantity + 1)
                              }
                            >
                              +
                            </Button>
                          </div>
                        </td>
                        <td>{linea.producto.price} €</td>
                        <td>{linea.importe} €</td>
                        <td>
                          <DeleteButtonAlbaranLinea
                            onClick={() => handleDeleteLinea(Number(linea.id))}
                          />
                        </td>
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
                      <th>Importe</th>
                      <th
                        style={{
                          borderTopRightRadius: "0.625rem",
                        }}
                      ></th>
                    </tr>
                  </thead>
                  <tbody className="align-middle">
                    {lineas.map((linea) => (
                      <tr key={linea.id}>
                        <td>{linea.producto.barcode}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() =>
                                updateQuantity(linea, linea.quantity - 1)
                              }
                            >
                              -
                            </Button>

                            <span
                              style={{ minWidth: "20px", textAlign: "center" }}
                            >
                              {linea.quantity}
                            </span>

                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() =>
                                updateQuantity(linea, linea.quantity + 1)
                              }
                            >
                              +
                            </Button>
                          </div>
                        </td>
                        <td>{linea.importe} €</td>
                        <td>
                          <DeleteButtonAlbaranLinea
                            onClick={() => handleDeleteLinea(Number(linea.id))}
                          />
                        </td>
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

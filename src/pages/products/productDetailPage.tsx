import "./productDetailPage.css";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Image,
  Modal,
  Button,
} from "react-bootstrap";
import { useParams, Link, useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import type { ProductType } from "../../types/productApiTypes";
import { Product } from "../../api/apiProductos";
import { IoChevronBack } from "react-icons/io5";
import { DeleteButton } from "../../components/products/DeleteButton";
import { CancelButton } from "../../components/productDetail/CancelButton";
import { SaveButton } from "../../components/productDetail/SaveButton";
import { EditButton } from "../../components/productDetail/EditButton";
import { CrearProductoButton } from "../../components/productDetail/crearProductoButton";
import { ProductScan } from "../../components/products/ProductScan";
import { PiBarcodeBold } from "react-icons/pi";

export const ProductDetail: React.FC<{ isCreatePage: boolean }> = ({
  isCreatePage = false,
}) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const productApi = new Product();
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  // 📸 NUEVO: referencia al input file
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 📸 NUEVO: guardar archivo
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Escáner y modales
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [showScanSuccess, setShowScanSuccess] = useState(false);
  const [showScanError, setShowScanError] = useState(false);

  const handleScan = (barcode: string) => {
    try {
      if (!barcode) throw new Error("No barcode detected");

      setProduct((prev) => (prev ? { ...prev, barcode } : null));

      setIsScannerOpen(false);
      setShowScanSuccess(true);
    } catch (error) {
      setIsScannerOpen(false);
      setShowScanError(true);
    }
  };

  // 📸 NUEVO: manejar captura de imagen
  const handleImageCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);

    const previewUrl = URL.createObjectURL(file);

    setProduct((prev) => (prev ? { ...prev, image: previewUrl } : prev));
  };

  useEffect(() => {
    const fetchProduct = async () => {
      const product: ProductType | null = await productApi.getProduct();
      setProduct(product);
      setLoading(false);
      if (product === null) {
        navigate("/products");
      }
    };
    if (!isCreatePage) {
      fetchProduct();
    } else {
      setProduct({
        name: "",
        price: 0,
        description: "",
        image: "",
        barcode: "",
      });
      setLoading(false);
      setIsEditing(true);
    }
  }, [id]);

  const handleCrearProducto = () => {
    if (product?.price === undefined || product.price < 0) {
      alert("El precio no puede ser menor que 0");
      return;
    }

    // 📦 NUEVO: FormData
    const formData = new FormData();
    if (product) {
      formData.append("name", product.name);
      formData.append("price", String(product.price));
      formData.append("description", product.description);
      formData.append("barcode", product.barcode);

      if (imageFile) {
        formData.append("image", imageFile);
      }
    }

    navigate("/products");
  };

  return (
    <>
      {loading || (product === null && !isCreatePage) ? (
        <p>Producto no encontrado</p>
      ) : (
        <Container className="py-5 mb-5">
          {/* Back link */}
          <Row className="mb-4">
            <Col xs={12}>
              <Link to="/products" className="back-link">
                <IoChevronBack /> Volver a Productos
              </Link>
            </Col>
          </Row>

          {/* Title + Actions */}
          <Row className="mb-3">
            <Col
              xs={12}
              md={7}
              className="d-flex  align-items-center justify-content-between gap-2"
            >
              {isEditing ? (
                <Form.Control
                  type="text"
                  value={product.name}
                  placeholder="Nombre del producto"
                  onChange={(e) =>
                    setProduct({ ...product, name: e.target.value })
                  }
                />
              ) : (
                <h1 className="title mb-0 flex-grow-1">{product.name}</h1>
              )}
            </Col>
            <Col
              xs={12}
              md={5}
              className="d-flex  align-items-center justify-content-end gap-2 flex-wrap"
            >
              {!isEditing ? (
                <>
                  <EditButton onClick={() => setIsEditing(true)} />
                  <DeleteButton
                    showText={true}
                    minimalStyle={false}
                    className="p-1"
                  />
                </>
              ) : (
                <div className="d-flex gap-2 flex-wrap">
                  {!isCreatePage ? (
                    <SaveButton onClick={() => setIsEditing(false)} />
                  ) : (
                    <CrearProductoButton onClick={handleCrearProducto} />
                  )}
                  <CancelButton onClick={() => setIsEditing(false)} />
                </div>
              )}
            </Col>
          </Row>

          <Row>
            {/* Img */}
            <Col xs={12} md={7} className="mb-3">
              <Card className="image-card">
                {/* 📸 INPUT OCULTO */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  style={{ display: "none" }}
                  onChange={handleImageCapture}
                />
                {isEditing || isCreatePage ? (
                  /*<Form.Control
                    type="text"
                    placeholder="URL de la imagen"
                    value={product.image}
                    onChange={(e) =>
                      setProduct({ ...product, image: e.target.value })
                    }
                  />*/
                  <>
                    {product?.image ? (
                      <Image
                        src={product.image}
                        alt="preview"
                        fluid
                        rounded
                        className="product-image mb-2"
                      />
                    ) : (
                      <span>No Image</span>
                    )}

                    <Button
                      variant="dark"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      📸 Hacer foto
                    </Button>
                  </>
                ) : product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fluid={true}
                    rounded
                    className="product-image"
                  />
                ) : (
                  <span className="placeholder">No Image Available</span>
                )}
              </Card>
            </Col>

            {/* Details*/}
            <Col xs={12} md={5} className="mb-5">
              <Card className="details-card mb-4 p-2">
                <Card.Body>
                  <h2 className="card-title">Product Details</h2>

                  <div className="detail-item">
                    <span className="label">Barcode</span>
                    <div className="d-flex align-items-center gap-1">
                      <PiBarcodeBold
                        size={24}
                        style={{
                          display: "inline-block",
                          cursor: isCreatePage ? "pointer" : "default",
                          color: isCreatePage ? "#000" : "#888",
                        }}
                        onClick={() => {
                          if (isCreatePage) setIsScannerOpen(true);
                        }}
                      />
                      <span className="value" placeholder>
                        {product.barcode}
                      </span>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="label">Price</span>

                    {isEditing ? (
                      <Form.Control
                        type="number"
                        value={product.price}
                        onChange={(e) =>
                          setProduct({
                            ...product,
                            price: Number(e.target.value),
                          })
                        }
                      />
                    ) : (
                      <span className="value">{product.price} €</span>
                    )}
                  </div>
                </Card.Body>
              </Card>
              {/* Description*/}
              <Card className="description-card p-2">
                <Card.Body>
                  <h2 className="card-title">Description</h2>

                  {isEditing ? (
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Descripción del producto"
                      value={product.description}
                      onChange={(e) =>
                        setProduct({ ...product, description: e.target.value })
                      }
                    />
                  ) : (
                    <p>{product.description}</p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      )}
      {/* MODAL ESCÁNER */}
      <Modal
        show={isScannerOpen}
        onHide={() => setIsScannerOpen(false)}
        backdrop="static"
      >
        <Modal.Header>
          <Modal.Title>Escanear Código de Barras</Modal.Title>
          <Button variant="close" onClick={() => setIsScannerOpen(false)} />
        </Modal.Header>
        <Modal.Body className="p-0">
          {isScannerOpen && <ProductScan onScan={handleScan} />}
        </Modal.Body>
        <Modal.Footer>Escanea el código de barras del producto</Modal.Footer>
      </Modal>

      {/* MODAL SUCCESS */}
      <Modal show={showScanSuccess} onHide={() => setShowScanSuccess(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Escaneo exitoso</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          El código de barras se ha añadido correctamente.
        </Modal.Body>
      </Modal>

      {/* MODAL ERROR */}
      <Modal show={showScanError} onHide={() => setShowScanError(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Error al escanear</Modal.Title>
        </Modal.Header>
        <Modal.Body>No se pudo detectar un código de barras válido.</Modal.Body>
      </Modal>
    </>
  );
};

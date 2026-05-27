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
import { DeleteButtonProduct } from "../../components/products/DeleteButtonProduct";
import { CancelButton } from "../../components/productDetail/CancelButton";
import { SaveButton } from "../../components/productDetail/SaveButton";
import { EditButton } from "../../components/productDetail/EditButton";
import { CrearProductoButton } from "../../components/productDetail/crearProductoButton";
import { ProductScan } from "../../components/products/ProductScan";
import { PiBarcodeBold } from "react-icons/pi";
import Swal from "sweetalert2";

export const ProductDetail: React.FC<{ isCreatePage: boolean }> = ({
  isCreatePage = false,
}) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [editedProduct, setEditedProduct] = useState<ProductType | null>(null); // Nuevo
  const productApi = new Product();
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const [errors, setErrors] = useState<{
    name?: string;
    barcode?: string;
    price?: string;
  }>({});

  const validateCreate = async () => {
    const newErrors: typeof errors = {};

    // comprobar que name existe
    if (!product.name || product.name.trim() === "") {
      newErrors.name = "El nombre es obligatorio";
    }

    // price required + número + > 0
    if (
      product.price === undefined ||
      product.price === null ||
      product.price === ""
    ) {
      newErrors.price = "El precio es obligatorio";
    } else if (isNaN(Number(product.price))) {
      newErrors.price = "El precio debe ser un número";
    } else if (Number(product.price) <= 0) {
      newErrors.price = "El precio debe ser mayor que 0";
    }

    // barcode required + 13 dígitos
    if (!product.barcode || product.barcode.trim() === "") {
      newErrors.barcode = "El código de barras es obligatorio";
    } else if (!/^\d{13}$/.test(product.barcode)) {
      newErrors.barcode = "El código de barras debe tener 13 dígitos";
    } else {
      // check barcode uniqueness
      const existingProduct = await productApi.getProductByBarcode(
        product.barcode,
      );
      console.log(existingProduct);

      if (existingProduct) {
        newErrors.barcode = "Este producto ya existe";
      }
    }

    setErrors(newErrors);

    // Si no hay errores → válido
    return Object.keys(newErrors).length === 0;
  };

  const validateEdit = async () => {
    const newErrors: typeof errors = {};
    // CHANGE EDITED PRODUCT

    // comprobar que name existe
    if (!editedProduct.name || editedProduct.name.trim() === "") {
      newErrors.name = "El nombre es obligatorio";
    }

    // price required + número + > 0
    if (
      editedProduct.price === undefined ||
      editedProduct.price === null ||
      editedProduct.price === ""
    ) {
      newErrors.price = "El precio es obligatorio";
    } else if (isNaN(Number(editedProduct.price))) {
      newErrors.price = "El precio debe ser un número";
    } else if (Number(editedProduct.price) <= 0) {
      newErrors.price = "El precio debe ser mayor que 0";
    }

    // barcode required + 13 dígitos
    if (!editedProduct.barcode || editedProduct.barcode.trim() === "") {
      newErrors.barcode = "El código de barras es obligatorio";
    } else if (!/^\d{13}$/.test(editedProduct.barcode)) {
      newErrors.barcode = "El código de barras debe tener 13 dígitos";
    }

    setErrors(newErrors);

    // Si no hay errores → válido
    return Object.keys(newErrors).length === 0;
  };

  const [isEditing, setIsEditing] = useState(false);

  const navigateProducts = () => {
    navigate("/products");
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);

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

  const handleImageCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);

    const previewUrl = URL.createObjectURL(file);

    /* setProduct((prev) => (prev ? { ...prev, image: previewUrl } : prev)); */
    if (isEditing && !isCreatePage) {
      setEditedProduct((prev) =>
        prev ? { ...prev, image: previewUrl } : null,
      );
    } else {
      setProduct((prev) => (prev ? { ...prev, image: previewUrl } : prev));
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      const product = await productApi.getProduct(String(id));

      if (product === null) {
        navigate("/products");
      }

      setProduct(product);
      setEditedProduct(product); // Nuevo

      setLoading(false);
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

  /*  const buildFormData = () => {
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

    return formData;
  }; */

  const buildFormData = () => {
    const formData = new FormData();

    const data = isEditing && !isCreatePage ? editedProduct : product;

    if (data) {
      formData.append("name", data.name);
      formData.append("price", String(data.price));
      formData.append("description", data.description);
      formData.append("barcode", data.barcode);
    }

    if (imageFile) {
      formData.append("image", imageFile);
    }

    return formData;
  };

  const handleCrearProducto = async () => {
    try {
      if (!product) return;

      const isValid = await validateCreate(); // he añadido el await
      if (!isValid) return;

      const formData = buildFormData();

      const productApi = new Product();
      await productApi.createProduct(formData);

      await Swal.fire({
        title: "Éxito!",
        icon: "success",
        text: "Se ha creado el producto",
        showCloseButton: true,
      });

      navigate("/products");
    } catch (error) {
      await Swal.fire({
        title: "Error",
        icon: "error",
        text: "No se pudo crear el producto",
      });
    }
  };

  const handleUpdateProduct = async () => {
    if (!product) return;

    const isValid = await validateEdit();
    if (!isValid) return;

    const formData = buildFormData();
    const productApi = new Product();

    await productApi.updateProduct(String(id), formData);

    setProduct(editedProduct); // CHANGED
    setIsEditing(false); // CHANGED

    await Swal.fire({
      title: "Éxito!",
      icon: "success",
      text: "Tus cambios han sido guardados",
    });

    navigate("/products");
  };

  //New
  const handleCancel = () => {
    if (isCreatePage) {
      setIsEditing(false);
      navigate("/products");
      return;
    }

    setEditedProduct(product);
    setImageFile(null);
    setErrors({});
    setIsEditing(false);
  };

  const activeProduct = isEditing && !isCreatePage ? editedProduct : product; //new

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
                <Form.Group>
                  <Form.Control
                    type="text"
                    /* value={product.name} */
                    value={activeProduct?.name || ""}
                    placeholder="Nombre del producto"
                    isInvalid={!!errors.name}
                    /* onChange={(e) =>
                      setProduct({ ...product, name: e.target.value })
                    } */
                    onChange={(e) => {
                      const value = e.target.value;

                      if (isEditing && !isCreatePage) {
                        setEditedProduct((prev) =>
                          prev ? { ...prev, name: value } : null,
                        );
                      } else {
                        setProduct((prev) =>
                          prev ? { ...prev, name: value } : prev,
                        );
                      }
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>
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
                  <DeleteButtonProduct
                    refresh={navigateProducts}
                    id={String(id)}
                    showText={true}
                    minimalStyle={false}
                    className="p-1"
                  />
                </>
              ) : (
                <div className="d-flex gap-2 flex-wrap">
                  {!isCreatePage ? (
                    <SaveButton onClick={handleUpdateProduct} />
                  ) : (
                    <CrearProductoButton onClick={handleCrearProducto} />
                  )}
                  <CancelButton onClick={handleCancel} /> // Change
                </div>
              )}
            </Col>
          </Row>

          <Row>
            {/* Img */}
            <Col xs={12} md={7} className="mb-3">
              <Card className="image-card">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  style={{ display: "none" }}
                  onChange={handleImageCapture}
                />
                {isEditing || isCreatePage ? (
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
                      📸 Seleccionar Imagen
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
                      <span className="value">{product.barcode}</span>
                    </div>
                    {errors.barcode && (
                      <div
                        style={{
                          color: "red",
                          fontSize: "12px",
                          marginTop: "4px",
                        }}
                      >
                        {errors.barcode}
                      </div>
                    )}
                  </div>

                  <div className="detail-item">
                    <span className="label">Price</span>

                    {isEditing ? (
                      <Form.Group>
                        <Form.Control
                          type="number"
                          /* value={product.price} */
                          value={activeProduct?.price || ""}
                          isInvalid={!!errors.price}
                          /* onChange={(e) =>
                            setProduct({
                              ...product,
                              price: Number(e.target.value),
                            })
                          } */
                          onChange={(e) => {
                            const value = Number(e.target.value);

                            if (isEditing && !isCreatePage) {
                              setEditedProduct((prev) =>
                                prev ? { ...prev, price: value } : null,
                              );
                            } else {
                              setProduct((prev) =>
                                prev ? { ...prev, price: value } : prev,
                              );
                            }
                          }}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.price}
                        </Form.Control.Feedback>
                      </Form.Group>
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
                      /* value={product.description} */
                      value={activeProduct?.description || ""}
                      /* onChange={(e) =>
                        setProduct({ ...product, description: e.target.value })
                      } */
                      onChange={(e) => {
                        const value = e.target.value;

                        if (isEditing && !isCreatePage) {
                          setEditedProduct((prev) =>
                            prev ? { ...prev, description: value } : null,
                          );
                        } else {
                          setProduct((prev) =>
                            prev ? { ...prev, description: value } : prev,
                          );
                        }
                      }}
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

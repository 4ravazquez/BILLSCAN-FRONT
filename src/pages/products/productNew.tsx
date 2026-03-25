import "./productDetailPage.css";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Form,
  Image,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import { useState, useMemo } from "react";
import type { ProductType } from "../../types/productApiTypes";
import { Product } from "../../api/apiProductos";
import { IoChevronBack } from "react-icons/io5";

export const CreateProduct: React.FC = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState<ProductType>({
    name: "",
    price: 0,
    description: "",
    image: "",
    barcode: "",
  });

  const [loading, setLoading] = useState(false);

  const productApi = useMemo(() => new Product(), []);

  const handleCreate = async () => {
    setLoading(true);
    try {
      await productApi.createProduct(product);
      navigate("/products");
    } catch (error) {
      console.error("Error creando producto:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5 mb-5">
      {/* Back link */}
      <Row className="mb-4">
        <Col xs={12}>
          <Link to="/products" className="back-link">
            <IoChevronBack /> Volver a Productos
          </Link>
        </Col>
      </Row>

      {/* Title + Action */}
      <Row className="mb-3">
        <Col xs={12} className="d-flex justify-content-between flex-wrap gap-2">
          <Form.Control
            type="text"
            placeholder="Nombre del producto"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
          />

          <Button
            variant="success"
            size="sm"
            onClick={handleCreate}
            disabled={loading}
          >
            {loading ? "Creando..." : "Crear"}
          </Button>
        </Col>
      </Row>

      <Row>
        {/* Imagen */}
        <Col xs={12} md={7} className="mb-3">
          <Card className="image-card p-3">
            <Form.Control
              type="text"
              placeholder="URL de la imagen"
              value={product.image}
              onChange={(e) =>
                setProduct({ ...product, image: e.target.value })
              }
            />

            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fluid
                rounded
                className="product-image mt-3"
              />
            ) : (
              <span className="placeholder mt-3">Preview de imagen</span>
            )}
          </Card>
        </Col>

        {/* Detalles */}
        <Col xs={12} md={5} className="mb-5">
          <Card className="details-card mb-4 p-2">
            <Card.Body>
              <h5 className="card-title">Product Details</h5>

              {/* Barcode */}
              <div className="detail-item">
                <span className="label">Barcode</span>
                <Form.Control
                  type="text"
                  placeholder="Código de barras"
                  value={product.barcode}
                  onChange={(e) =>
                    setProduct({ ...product, barcode: e.target.value })
                  }
                />
              </div>

              {/* Price */}
              <div className="detail-item">
                <span className="label">Price</span>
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
              </div>
            </Card.Body>
          </Card>

          {/* Descripción */}
          <Card className="description-card p-2">
            <Card.Body>
              <h5>Description</h5>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Descripción del producto"
                value={product.description}
                onChange={(e) =>
                  setProduct({
                    ...product,
                    description: e.target.value,
                  })
                }
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

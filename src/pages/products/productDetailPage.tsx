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
import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import type { ProductType } from "../../types/productApiTypes";
import { Product } from "../../api/apiProductos";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const productApi = new Product();

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const product = await productApi.getProduct();
      setProduct(product);
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <>
        <p>Producto no encontrado.</p>
      </>
    );
  }

  return (
    <Container className="py-5">
      {/* Back link */}
      <Row className="mb-5">
        <Col xs={12}>
          <Link to="/products" className="back-link">
            ← Volver a Productos
          </Link>
        </Col>
      </Row>

      {/* Title + Actions */}
      <Row className="mb-3 align-items-center">
        <Col
          xs={12}
          className="d-flex justify-content-between align-items-center flex-wrap gap-2"
        >
          {/* TITLE */}
          {isEditing ? (
            <Form.Control type="text" value={product.name} />
          ) : (
            <h1 className="title mb-0">{product.name}</h1>
          )}

          <div>
            {!isEditing ? (
              <>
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

      {/* Main Content */}
      <Row>
        {/* IMAGE */}
        <Col xs={12} md={7} className="mb-3">
          <Card className="image-card">
            {isEditing ? (
              <Form.Control
                type="text"
                placeholder="Image URL"
                value={product.image}
              />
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

        {/* DETAILS */}
        <Col xs={12} md={5} className="mb-5">
          <Card className="details-card mb-4">
            <Card.Body>
              <h5 className="card-title">Product Details</h5>

              <div className="detail-item">
                <span className="label">Barcode</span>
                <span className="value">
                  <span> 𝄃𝄃𝄂𝄂 </span> {product.barcode}
                </span>
              </div>

              <div className="detail-item">
                <span className="label">Price</span>

                {isEditing ? (
                  <Form.Control type="number" value={product.price} />
                ) : (
                  <span className="value">{product.price} €</span>
                )}
              </div>
            </Card.Body>
          </Card>
          <Card className="description-card">
            <Card.Body>
              <h5>Description</h5>

              {isEditing ? (
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={product.description}
                />
              ) : (
                <p>{product.description}</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;

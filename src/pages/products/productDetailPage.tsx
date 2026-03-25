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
import { useParams, Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import type { ProductType } from "../../types/productApiTypes";
import { Product } from "../../api/apiProductos";
import { IoChevronBack } from "react-icons/io5";

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const productApi = new Product();
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const product: ProductType | null = await productApi.getProduct();
      setProduct(product);
      setLoading(false);
      if (product === null) {
        navigate("/products");
      }
    };

    fetchProduct();
  }, [id]);

  return (
    <>
      {!loading || product === null ? (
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
              className="d-flex justify-content-between flex-wrap gap-2"
            >
              {isEditing ? (
                <Form.Control
                  type="text"
                  value={product.name}
                  onChange={(e) =>
                    setProduct({ ...product, name: e.target.value })
                  }
                />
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

          <Row>
            {/* Img */}
            <Col xs={12} md={7} className="mb-3">
              <Card className="image-card">
                {isEditing ? (
                  <Form.Control
                    type="text"
                    placeholder="Image URL"
                    value={product.image}
                    onChange={(e) =>
                      setProduct({ ...product, image: e.target.value })
                    }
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

            {/* Details*/}
            <Col xs={12} md={5} className="mb-5">
              <Card className="details-card mb-4 p-2">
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
                  <h5>Description</h5>

                  {isEditing ? (
                    <Form.Control
                      as="textarea"
                      rows={4}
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
    </>
  );
};

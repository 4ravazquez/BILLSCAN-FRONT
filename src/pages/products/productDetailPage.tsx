import { useParams } from "react-router";
import { useEffect, useState } from "react";
import type { ProductType } from "../../types/productApiTypes";
import { Product } from "../../api/apiProductos";
import { Link } from "react-router";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const productApi = new Product();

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
    <Container>
      {/* Back link */}
      <Row>
        <Col>
          <Link to="/products">Volver a Productos</Link>
        </Col>
      </Row>

      {/* Title + Actions */}
      <Row>
        <Col>
          <h1>{product.name}</h1>
          <div>{/*Botones*/}</div>
        </Col>
      </Row>

      {/* Img + Product Details */}
      <Row>
        <Col>
          <div>
            <img src={product.image} alt={product.name} />
          </div>
        </Col>
        <Col>
          <div>
            <h2>Product Details</h2>

            <div className="detail-item">
              <span className="label">Barcode</span>
              <span className="value">
                <span className="material-symbols-outlined">barcode</span>
                {product.barcode}
              </span>
            </div>

            <div className="detail-item">
              <span className="label">Price</span>
              <span className="value">{product.price} €</span>
            </div>
          </div>
        </Col>
      </Row>

      {/* Description */}
      <Row>
        <Col>
          <div>
            <h2>Description</h2>
            <p>{product.description}</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;

import { Container, Row, Col, Table } from "react-bootstrap";
import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import type { AlbaranesType } from "../types/albaranesApiTypes";
import { Albaran } from "../api/apiAlbaranes";
import { IoChevronBack } from "react-icons/io5";
import { EditButton } from "../components/productDetail/EditButton";
import { DeleteButton } from "../components/products/DeleteButton";
import { SaveButton } from "../components/productDetail/SaveButton";
import { CancelButton } from "../components/productDetail/CancelButton";
import { DownloadButton } from "../components/Albaranes/DownloadButton";
import { AlbaranDetailTable } from "../components/Albaranes/AlbaranDetailTable";
import type { ProductType } from "../types/productApiTypes";
import { Product } from "../api/apiProductos";

// Mover a interfaces
type ProductWithQuantity = ProductType & {
  quantity: number;
};

export const AlbaranDetail = ({ products }: { products: ProductType[] }) => {
  const { id } = useParams<{ id: string }>();
  const [albaran, setAlbaran] = useState<AlbaranesType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const albaranApi = new Albaran();

  const [isEditing, setIsEditing] = useState(false);
  const [productsWithQty, setProductsWithQty] = useState<ProductWithQuantity[]>(
    [],
  );
  const apiProducts = new Product();

  useEffect(() => {
    const fetchAlbaran = async () => {
      const albaran = await albaranApi.getAlbaran(String(id));
      setAlbaran(albaran);
      setLoading(false);
    };

    fetchAlbaran();
  }, [id]);

  useEffect(() => {
    const getProducts = async () => {
      const unrealProducts = await apiProducts.getAllProducts();
      const productsWithQty: ProductWithQuantity[] = unrealProducts.map(
        (product) => ({
          ...product,
          quantity: 0,
        }),
      );
      setProductsWithQty(productsWithQty.slice(0, 10));
    };
    getProducts();
  }, []);

  return (
    <>
      {loading || albaran === null ? (
        <p>Productos no encontrados</p>
      ) : (
        <>
          <Container className="py-4">
            <Row className="mb-4">
              <Col xs={12}>
                <Link to="/albaranes" className="back-link">
                  <IoChevronBack /> Volver a Albaranes
                </Link>
              </Col>
            </Row>
            <Row>
              <Col
                xs={12}
                className="d-flex justify-content-between flex-wrap gap-2 flex-row-reverse"
              >
                <div>
                  {!isEditing ? (
                    <>
                      <DownloadButton />
                      <EditButton onClick={() => setIsEditing(true)} />
                      <DeleteButton showText={true} minimalStyle={false} />
                    </>
                  ) : (
                    <>
                      <SaveButton onClick={() => setIsEditing(false)} />
                      <CancelButton onClick={() => setIsEditing(false)} />
                    </>
                  )}
                </div>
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
                        <th>{albaran.bill_number}</th>
                        <th>
                          {new Date(albaran.date).toISOString().split("T")[0]}
                        </th>
                      </tr>
                    </tbody>
                  </Table>
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  {<AlbaranDetailTable products={productsWithQty} />}
                </Col>
              </Row>
            </Container>
          </Container>
        </>
      )}
    </>
  );
};

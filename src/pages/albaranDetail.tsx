import { Container, Row, Col, Table } from "react-bootstrap";
import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import type { AlbaranesType } from "../types/albaranesApiTypes";
import { Albaran } from "../api/apiAlbaranes";
import { IoChevronBack } from "react-icons/io5";
import { EditButton } from "../components/productDetail/EditButton";
import { SaveButton } from "../components/productDetail/SaveButton";
import { CancelButton } from "../components/productDetail/CancelButton";
import { AlbaranDetailTable } from "../components/Albaranes/AlbaranDetailTable";
import { DeleteButtonAlbaran } from "../components/Albaranes/DeleteButtonAlbaran";
import type { LineaAlbaranType } from "../types/albaranLineaTypes";
import { useNavigate } from "react-router-dom";
import { AlbaranLinea } from "../api/apiAlbaranLineas";
import { AlbaranDetailTableMobile } from "../components/Albaranes/AlbaranDetailTableMobile";

export const AlbaranDetail = () => {
  const { id } = useParams<{ id: string }>();

  const [albaran, setAlbaran] = useState<AlbaranesType | null>(null);
  const [lineas, setLineas] = useState<LineaAlbaranType[]>([]);
  const [editedLineas, setEditedLineas] = useState<LineaAlbaranType[]>([]); // New
  const [loading, setLoading] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState(false);

  const albaranApi = new Albaran();
  const albaranLineaApi = new AlbaranLinea();

  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const navigateAlbaranes = () => {
    navigate("/albaranes");
  };

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();

    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  useEffect(() => {
    const fetchAlbaran = async () => {
      const albaran = await albaranApi.getAlbaran(String(id));
      setAlbaran(albaran);
      setLoading(false);
    };

    fetchAlbaran();
  }, [id]);

  useEffect(() => {
    const fetchLineas = async () => {
      if (!id) return;

      const data = await albaranApi.getLineasAlbaran(id);

      if (data) {
        setLineas(data.lineas);
        setEditedLineas(data.lineas); // copia editable
      }
    };

    fetchLineas();
  }, [id]);

  /* const updateQuantity = async (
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
      alert("Error actualizando línea");
    }
  }; */

  const updateQuantity = (linea: LineaAlbaranType, newQuantity: number) => {
    if (newQuantity < 1) return;

    setEditedLineas((prev) =>
      prev.map((l) =>
        l.id === linea.id
          ? {
              ...l,
              quantity: newQuantity,
              importe: newQuantity * l.producto.price,
            }
          : l,
      ),
    );
  };

  /* const handleDeleteLinea = async (id: number) => {
    try {
      await albaranLineaApi.delete(id);

      setLineas((prev) => prev.filter((l) => Number(l.id) !== id)); 
    } catch {
      alert("Error eliminando línea");
    }
  }; */

  const handleDeleteLinea = (id: number) => {
    setEditedLineas((prev) => prev.filter((l) => Number(l.id) !== id));
  };

  const handleCancel = () => {
    setEditedLineas(lineas); // vuelve al original
    setIsEditing(false);
  };

  const handleSave = async () => {
    try {
      await Promise.all(
        editedLineas.map((linea) =>
          albaranLineaApi.update(Number(linea.id), {
            producto_id: Number(linea.producto.id),
            quantity: linea.quantity,
            importe: linea.quantity * linea.producto.price,
          }),
        ),
      );

      // detectar eliminadas
      const deleted = lineas.filter(
        (l) => !editedLineas.some((e) => e.id === l.id),
      );

      await Promise.all(
        deleted.map((l) => albaranLineaApi.delete(Number(l.id))),
      );

      if (editedLineas.length === 0) {
        await albaranApi.deleteAlbaran(String(id));
        navigate("/albaranes");
        return;
      }

      setLineas(editedLineas);
      setIsEditing(false);
    } catch {
      alert("Error guardando cambios");
    }
  };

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
                <div className="d-flex gap-2">
                  {!isEditing ? (
                    <>
                      <EditButton onClick={() => setIsEditing(true)} />
                      <DeleteButtonAlbaran
                        refresh={navigateAlbaranes}
                        id={String(id)}
                        showText={true}
                        minimalStyle={false}
                      />
                    </>
                  ) : (
                    <>
                      <SaveButton onClick={handleSave} /> //funcion
                      <CancelButton onClick={handleCancel} /> //funcion
                    </>
                  )}
                </div>
              </Col>
            </Row>
          </Container>
          <Container className="bg-white rounded p-5">
            <Container className="mb-5">
              <Row className="mb-4">
                <Col xs={12} md={6}>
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
                  {isMobile ? (
                    <AlbaranDetailTableMobile
                      lineas={editedLineas}
                      isEditing={isEditing}
                      onUpdateQuantity={updateQuantity}
                      onDeleteLinea={handleDeleteLinea}
                    />
                  ) : (
                    <AlbaranDetailTable
                      lineas={editedLineas}
                      isEditing={isEditing}
                      onUpdateQuantity={updateQuantity}
                      onDeleteLinea={handleDeleteLinea}
                    />
                  )}
                </Col>
              </Row>
            </Container>
          </Container>
        </>
      )}
    </>
  );
};

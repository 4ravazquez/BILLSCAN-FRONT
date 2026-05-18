import { Card, Col, Container, Row, Table } from "react-bootstrap";
import type { AlbaranesType } from "../types/albaranesApiTypes";
import { useEffect, useState } from "react";
import { Albaran } from "../api/apiAlbaranes";

export const Dashboard = () => {
  const [albaranes, setAlbaranes] = useState<AlbaranesType[]>([]);
  const [loading, setLoading] = useState(); // arreglar

  useEffect(() => {
    const fetchAlbaranes = async () => {
      const data = await albaranesService.getAllAlbaranes();
      setAlbaranes(data);
    };

    fetchAlbaranes();
  }, []);

  const albaranesService = new Albaran();

  return (
    <Container className="py-5">
      <Row>
        <Col xs={12} className="p-2">
          <h1>Dashboard</h1>
          <p>Vista general del procesamiento de Albaranes</p>
        </Col>
      </Row>
      <Row className="d-flex flex-wrap gap-1">
        <Col>
          <Card className="p-3">
            <Card.Title className="text-uppercase fs-6">Completed</Card.Title>
            <span>2</span>
          </Card>
        </Col>
        <Col>
          <Card className="p-3">
            <Card.Title className="text-uppercase fs-6">Pending</Card.Title>
            <span>2</span>
          </Card>
        </Col>
        <Col>
          <Card className="p-3">
            <Card.Title className="text-uppercase fs-6">Error</Card.Title>
            <span>2</span>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col>
          <Container className="mt-5 p-0">
            <h2 className="fs-5">ÚLTIMOS ALBARANES</h2>
            <p>Últimos Albaranes Procesados</p>
            <Table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>FECHA</th>
                  <th>EMPRESA</th>
                  <th>IMPORTE</th>
                  <th>ESTADO</th>
                </tr>
              </thead>
              <tbody>
                {albaranes.map((albaran) => (
                  <tr key={albaran.id}>
                    <td>{albaran.bill_number}</td>
                    <td>
                      {new Date(albaran.date).toISOString().split("T")[0]}
                    </td>
                    <td>{albaran.empresa.name}</td>
                    <td>{albaran.total} €</td>
                    <td>Hola</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

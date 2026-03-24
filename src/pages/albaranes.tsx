import { Col, Container, Row } from "react-bootstrap";
import { AlbaranesTable } from "../components/Albaranes/AlbaranesTable";

export const Albaranes = () => {
  return (
    <Container className="py-5">
      <Row>
        <Col xs={4}>
          <h1>Albaranes</h1>
          <p>{/* */} Albaranes</p>
        </Col>
        <Col xs={8}>
          <div>{/*Botones*/}</div>
        </Col>
      </Row>
      <Row>
        <Col xs={12}>
          <AlbaranesTable albaranes={[]} />
        </Col>
      </Row>
    </Container>
  );
};

import { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

type User = {
  email: string;
  password: string;
};

export const Home = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState<User>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    // Email válido
    if (!user.email.includes("@")) {
      newErrors.email = "El email no es válido";
    }

    // Password mínimo 8 caracteres
    if (user.password.length < 8) {
      newErrors.password = "La contraseña debe tener al menos 8 caracteres";
    }

    setErrors(newErrors);

    // Si no hay errores → válido
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // VALIDAR FORMULARIO
    const isValid = validate();
    if (!isValid) return;

    const request = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        password: user.password,
      }),
    });
    console.log(request);
    if (request.ok === false) return;
    const data = await request.json();
    localStorage.setItem("token", data.token);
    navigate("/albaranes");
  };

  return (
    <Container className="py-4 px-3 px-md-5 min-vh-100 d-flex align-items-center">
      <Row className="w-100 align-items-center g-4">
        <Col md={12} lg={6}>
          <h1 className="display-6 fw-bold"> 𝄃𝄃𝄂𝄂𝄀 BILLSCAN</h1>
          <h2 className="fs-4 fs-md-3">Gestiona tus Albaranes sin esfuerzo</h2>
          <p>
            Escanea códigos de barras, añade productos y crea facturas en
            cuestión de segundos. Gestiona todas tus transacciones en un solo
            lugar.
          </p>
        </Col>
        <Col className="text-center text-lg-start" xs={12} lg={6}>
          <Card className="p-5 h-100 w-100">
            <h3 className="text-center mb-3">INICIAR SESIÓN</h3>

            <Form onSubmit={handleSubmit} noValidate>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={user.email}
                  isInvalid={!!errors.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                  type="password"
                  value={user.password}
                  isInvalid={!!errors.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                  required
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Button type="submit" className="w-100 mb-3">
                Iniciar sesión
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

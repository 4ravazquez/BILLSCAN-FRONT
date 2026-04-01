import { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

type User = {
  email: string;
  password: string;
  confirmPassword?: string;
};

export const Home = () => {
  const [isLogin, setIsLogin] = useState(true);

  const [user, setUser] = useState<User>({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isLogin && user.password !== user.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    if (isLogin) {
      console.log("Login:", user);
    } else {
      console.log("Register:", user);
    }
  };

  return (
    <Container className="p-5">
      <Row>
        <Col md={12} lg={6}>
          <h1>Gestiona tus Albaranes sin esfuerzo</h1>
          <p>
            Escanea códigos de barras, añade productos y crea facturas en
            cuestión de segundos. Gestiona todas tus transacciones en un solo
            lugar.
          </p>
          <div>
            <img src="" />
          </div>
        </Col>
        <Col md={12} lg={6} className="p-5">
          <Card className="p-5">
            <h3 className="text-center mb-3">
              {isLogin ? "INICIAR SESIÓN" : "CREA TU CUENTA"}
            </h3>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                  type="password"
                  value={user.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                  required
                />
              </Form.Group>

              {/* SOLO EN REGISTRO */}
              {!isLogin && (
                <Form.Group className="mb-3">
                  <Form.Label>Confirmar contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    value={user.confirmPassword}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        confirmPassword: e.target.value,
                      })
                    }
                    required
                  />
                </Form.Group>
              )}

              <Button type="submit" className="w-100 mb-3">
                {isLogin ? "Iniciar sesión" : "Registrarse"}
              </Button>
            </Form>
            <div className="text-center">
              <span>
                {isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}
              </span>{" "}
              <Button variant="link" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Regístrate" : "Inicia sesión"}
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

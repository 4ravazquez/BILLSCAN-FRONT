import { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

type User = {
  email: string;
  password: string;
  confirmPassword?: string;
};

export const Home = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [user, setUser] = useState<User>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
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

    // Confirm password solo en registro
    if (!isLogin && user.password !== user.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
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
    navigate("/dashboard");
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
          <Card className="p-5 h-100 w-100">
            <h3 className="text-center mb-3">
              {isLogin ? "INICIAR SESIÓN" : "CREA TU CUENTA"}
            </h3>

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

              {/* SOLO EN REGISTRO */}
              {!isLogin && (
                <Form.Group className="mb-3">
                  <Form.Label>Confirmar contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    value={user.confirmPassword}
                    isInvalid={!!errors.confirmPassword}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        confirmPassword: e.target.value,
                      })
                    }
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.confirmPassword}
                  </Form.Control.Feedback>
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

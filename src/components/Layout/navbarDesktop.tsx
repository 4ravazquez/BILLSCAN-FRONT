import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

export const NavbarDesktop = () => {
  return (
    <Navbar className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="./albaranes">
          <img
            src="/codigo-de-barras.png"
            alt="Logo de BillScan"
            width="30"
            height="30"
          />
          <span className="ps-2">BillScan</span>
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/albaranes">
            Albaranes
          </Nav.Link>
          <Nav.Link as={Link} to="/products">
            Productos
          </Nav.Link>
          <Nav.Link as={Link} to="/">
            <span className="material-symbols-outlined">Logout</span>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

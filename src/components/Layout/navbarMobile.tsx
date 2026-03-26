import { Link } from "react-router-dom";
import "./navbarMobile.css";
import { Container, Nav, Navbar } from "react-bootstrap";

export const NavbarMobile = () => {
  return (
    <Navbar className="bg-body-tertiary">
      <Container className="p-0">
        <Nav className="flex justify-around items-center w-full">
          <Nav.Link as={Link} to="/albaranes">
            <span className="material-symbols-outlined">receipt</span>
          </Nav.Link>
          <Nav.Link as={Link} to="/products">
            <span className="material-symbols-outlined">trolley</span>
          </Nav.Link>
          <Nav.Link>
            <span className="material-symbols-outlined">barcode_scanner</span>
          </Nav.Link>
          <Nav.Link>
            <span className="material-symbols-outlined">logout</span>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

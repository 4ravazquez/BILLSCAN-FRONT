import { Link } from "react-router-dom";
import { Container, Nav, Navbar } from "react-bootstrap";
import { BiReceipt } from "react-icons/bi";
import { PiTrolleySuitcase } from "react-icons/pi";
import { PiBarcodeBold } from "react-icons/pi";
import { HiOutlineLogout } from "react-icons/hi";

export const NavbarMobile = () => {
  return (
    <Navbar className="bg-body-tertiary">
      <Container>
        <Nav className="d-flex justify-space-between">
          <Nav.Link as={Link} to="/albaranes">
            <BiReceipt />
          </Nav.Link>
          <Nav.Link as={Link} to="/products">
            <PiTrolleySuitcase />
          </Nav.Link>
          <Nav.Link as={Link} to="/albaranes/create">
            <PiBarcodeBold />
          </Nav.Link>
          <Nav.Link as={Link} to="/">
            <HiOutlineLogout />
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

// Añadir navlink para dashboard

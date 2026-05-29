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
        <Nav className="w-100 d-flex justify-content-around align-items-center">
          <Nav.Link as={Link} to="/albaranes">
            <BiReceipt size={16} />
          </Nav.Link>
          <Nav.Link as={Link} to="/products">
            <PiTrolleySuitcase size={16} />
          </Nav.Link>
          <Nav.Link as={Link} to="/albaranes/create">
            <PiBarcodeBold size={16} />
          </Nav.Link>
          <Nav.Link as={Link} to="/">
            <HiOutlineLogout size={16} />
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

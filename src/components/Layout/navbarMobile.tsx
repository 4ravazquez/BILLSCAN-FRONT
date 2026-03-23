import "./navbarMobile.css";
import { Container, Nav, Navbar } from "react-bootstrap";
// import { Link } from "react-router";

export const NavbarMobile = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Nav className="me-auto">
          <Nav.Link href="../pages/albaranes/X">
            <span className="material-symbols-outlined">receipt</span>
          </Nav.Link>
          <Nav.Link href="../pages/products/productsPage">
            <span className="material-symbols-outlined">trolley</span>
          </Nav.Link>
          <Nav.Link href="./scanner">
            <span className="material-symbols-outlined">barcode_scanner</span>
          </Nav.Link>
          <Nav.Link href="./logout">
            <span className="material-symbols-outlined">
              <span className="material-symbols-outlined">logout</span>
            </span>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

/*<ul className="navbar-mobile">
      <li className="navbar-mobile-item">
        <Link to="/albaranes">
          <span className="material-symbols-outlined">receipt</span>
        </Link>
      </li>
      <li>
        <Link to="/products">
          <span className="material-symbols-outlined">trolley</span>
        </Link>
      </li>
      <li>
        <Link to="/scanner">
          <span className="material-symbols-outlined">barcode_scanner</span>
        </Link>
      </li>
      <li>
        <Link to="/">
          <span className="material-symbols-outlined">logout</span>
        </Link>
      </li>
    </ul>
    */

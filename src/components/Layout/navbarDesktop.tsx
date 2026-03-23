/*import { Link } from "react-router";

export const NavbarDesktop = () => {
  return (
    // Navbar Privado
    <>
      <div>
        <Link to="/albaranes">
          <img
            src="../../assets/images/codigo-de-barras.png"
            alt="Logo de BillScan, codigo de barras"
          />
          BillScan
        </Link>
      </div>
      <div>
        <ul>
          <li>
            <Link to="/albaranes">Albaranes</Link>
          </li>
          <li>
            <Link to="/products">Productos</Link>
          </li>
          <li>
            <Link to="/">
              <span className="material-symbols-outlined">logout</span>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};
*/

import { Container, Nav, Navbar } from "react-bootstrap";

export const NavbarDesktop = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="./albaranes">
          <img
            src="../../assets/images/codigo-de-barras.png"
            alt="Logo de BillScan"
          />
          BillScan
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="../pages/albaranes/X">Albaranes</Nav.Link>
          <Nav.Link href="../pages/products/productsPage">Productos</Nav.Link>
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

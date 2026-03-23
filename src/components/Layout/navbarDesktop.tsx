import { Container, Nav, Navbar } from "react-bootstrap";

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
          <Nav.Link href="../pages/albaranes/X">Albaranes</Nav.Link>
          <Nav.Link href="../pages/products/productsPage">Productos</Nav.Link>
          <Nav.Link href="./logout">
            <span className="material-symbols-outlined">
              <span>|</span>logout
            </span>
            Logout
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

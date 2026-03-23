import { Link } from "react-router";

export const NavBar = () => {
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

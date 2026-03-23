import { Link } from "react-router";

export const NavbarMobile = () => {
  return (
    <ul>
      <li>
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
  );
};

import type { ProductType } from "../../types/productApiTypes";
import Table from "react-bootstrap/Table";
import { useNavigate } from "react-router-dom";

export const ProductTableMobile = ({
  products,
}: {
  products: ProductType[];
}) => {
  const navigate = useNavigate();

  return (
    <Table responsive table-borderless hover className="my-3">
      <thead className="table-dark">
        <tr>
          <th
            colSpan={2}
            style={{
              borderTopLeftRadius: "0.625rem",
            }}
          >
            Producto
          </th>
          <th
            style={{
              borderTopRightRadius: "0.625rem",
            }}
          >
            Precio
          </th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr
            key={product.id}
            onClick={() => navigate(`/products/${product.id}`)}
            style={{ cursor: "pointer" }}
          >
            <td>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "50px", height: "50px", objectFit: "cover" }}
              ></img>
            </td>
            <td>{product.name}</td>
            <td>{product.price} €</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

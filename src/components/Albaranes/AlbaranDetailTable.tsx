import Table from "react-bootstrap/Table";
import type { ProductType } from "../../types/productApiTypes";

export const AlbaranDetailTable = ({
  products,
}: {
  products: ProductType[];
}) => {
  return (
    <Table responsive table-borderless hover className="my-3">
      <thead className="table-dark">
        <tr>
          <th
            style={{
              borderTopLeftRadius: "0.625rem",
            }}
          >
            Cod.
          </th>
          <th>Producto</th>
          <th>Ud.</th>
          <th
            style={{
              borderTopRightRadius: "0.625rem",
            }}
          >
            Precio
          </th>
        </tr>
      </thead>
      <tbody className="align-middle">
        {products.map((product) => (
          <tr key={product.id}>
            <td>{product.barcode}</td>
            <td>{product.name}</td>
            <td>{{ ...product, quantity: 0 }.quantity}</td>
            <td>{product.price} €</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

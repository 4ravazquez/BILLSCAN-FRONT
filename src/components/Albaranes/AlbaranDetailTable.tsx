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
          <th>Precio</th>
          <th
            style={{
              borderTopRightRadius: "0.625rem",
            }}
          >
            Importe
          </th>
        </tr>
      </thead>
      <tbody className="align-middle">
        {products.map((product) => (
          <tr key={product.id}>
            <td>{product.barcode}</td>
            <td>{product.name}</td>
            <td>{/*{{product.quantity}}*/}</td>
            <td>{product.price} €</td>
            <td>{/*{(product.quantity) * (product.price).toFixed(2)}*/} €</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

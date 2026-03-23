import type { ProductType } from "../../types/productApiTypes";
import { DeleteButton } from "./DeleteButton";
import Table from "react-bootstrap/Table";
import { ReadButton } from "./ReadButton";

type Props = {
  products: ProductType[];
};

export const ProductTable = ({ products }: Props) => {
  return (
    <Table responsive striped bordered hover>
      <thead>
        <tr>
          <th></th>
          <th>Nombre</th>
          <th>Barcode</th>
          <th>Descripción</th>
          <th>Precio</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "50px", height: "50px", objectFit: "cover" }}
              ></img>
            </td>
            <td>{product.name}</td>
            <td>{product.barcode}</td>
            <td>{product.description}</td>
            <td>{product.price} €</td>
            <td>
              <ReadButton />
              <DeleteButton />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

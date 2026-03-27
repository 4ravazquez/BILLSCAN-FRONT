import type { ProductType } from "../../types/productApiTypes";
import { DeleteButton } from "./DeleteButton";
import Table from "react-bootstrap/Table";
import { ReadButton } from "./ReadButton";

export const ProductTable = ({ products }: { products: ProductType[] }) => {
  return (
    <Table responsive table-borderless hover className="my-3">
      <thead className="table-dark">
        <tr>
          <th
            style={{
              borderTopLeftRadius: "0.625rem",
            }}
          ></th>
          <th>Nombre</th>
          <th>Barcode</th>
          <th>Descripción</th>
          <th
            style={{
              width: "6rem",
            }}
          >
            Precio
          </th>
          <th
            style={{
              borderTopRightRadius: "0.625rem",
            }}
          >
            Actions
          </th>
        </tr>
      </thead>

      <tbody className="align-middle">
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
              <td>
                <ReadButton id={"product.id"} type={"products"} />
              </td>
              <td>
                <DeleteButton showText={false} minimalStyle={true} />
              </td>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

import type { ProductType } from "../../types/productApiTypes";
import { DeleteButtonProduct } from "./DeleteButtonProduct";
import Table from "react-bootstrap/Table";
import { ReadButton } from "./ReadButton";

export const ProductTable = ({ products }: { products: ProductType[] }) => {
  const refresh = () => {
    window.location.reload();
  };
  return (
    <Table responsive table-borderless hover className="my-3">
      <thead className="table-dark">
        <tr>
          <th
            style={{
              borderTopLeftRadius: "0.625rem",
            }}
          >
            Producto
          </th>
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
              <div className="d-flex align-items-center gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: "50px", height: "50px", objectFit: "cover" }}
                ></img>
                <span className="d-block">{product.name}</span>
              </div>
            </td>
            <td>{product.barcode}</td>
            <td>{product.description}</td>
            <td>{product.price} €</td>
            <td>
              <div className="d-flex d-inline-block">
                <ReadButton id={product.id} type={"products"} />
                <DeleteButtonProduct
                  refresh={refresh}
                  id={product.id}
                  showText={false}
                  minimalStyle={true}
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

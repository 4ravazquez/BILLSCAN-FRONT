import Table from "react-bootstrap/Table";
import type { LineaAlbaranType } from "../../types/albaranLineaTypes";

export const AlbaranDetailTable = ({
  lineas,
}: {
  lineas: LineaAlbaranType[];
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
        {lineas.map((linea) => (
          <tr key={linea.id}>
            <td>{linea.producto.barcode}</td>
            <td>{linea.producto.name}</td>
            <td>{linea.quantity}</td>
            <td>{linea.producto.price} €</td>
            <td>{linea.importe} €</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

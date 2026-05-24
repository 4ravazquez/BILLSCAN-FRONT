import Table from "react-bootstrap/Table";
import type { LineaAlbaranType } from "../../types/albaranLineaTypes";
import { Button } from "react-bootstrap";
import { DeleteButtonAlbaranLinea } from "./DeleteButtonAlbaranLinea";

type Props = {
  lineas: LineaAlbaranType[];
  isEditing: boolean;
  onUpdateQuantity: (linea: LineaAlbaranType, qty: number) => void;
  onDeleteLinea: (id: number) => void;
};

export const AlbaranDetailTable = ({
  lineas,
  isEditing,
  onUpdateQuantity,
  onDeleteLinea,
}: Props) => {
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
          {isEditing && <th>Acciones</th>}
        </tr>
      </thead>
      <tbody className="align-middle">
        {lineas.map((linea) => (
          <tr key={linea.id}>
            <td>{linea.producto.barcode}</td>
            <td>{linea.producto.name}</td>
            {/* <td>{linea.quantity}</td> */}
            <td>
              {isEditing ? (
                <div className="d-flex align-items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline-secondary"
                    onClick={() => onUpdateQuantity(linea, linea.quantity - 1)}
                  >
                    -
                  </Button>

                  <span style={{ minWidth: 20, textAlign: "center" }}>
                    {linea.quantity}
                  </span>

                  <Button
                    size="sm"
                    variant="outline-secondary"
                    onClick={() => onUpdateQuantity(linea, linea.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              ) : (
                linea.quantity
              )}
            </td>
            <td>{linea.producto.price} €</td>
            <td>{linea.importe} €</td>
            {isEditing && (
              <td>
                <DeleteButtonAlbaranLinea
                  onClick={() => onDeleteLinea(Number(linea.id))}
                />
                {/* <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => onDeleteLinea(Number(linea.id))}
                >
                  🗑
                </Button> */}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

import type { AlbaranesType } from "../../types/albaranesApiTypes";
import Table from "react-bootstrap/Table";
import { ReadButton } from "../products/ReadButton";
import { DeleteButton } from "../products/DeleteButton";

export const AlbaranesTable = ({
  albaranes,
}: {
  albaranes: AlbaranesType[];
}) => {
  console.log(albaranes);
  return (
    <Table responsive table-borderless hover className="my-3">
      <thead className="table-dark">
        <tr>
          <th
            style={{
              borderTopLeftRadius: "0.625rem",
            }}
          >
            Albaran
          </th>
          <th>Fecha</th>
          <th>Empresa</th>
          <th>Total</th>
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
        {albaranes.map((albaran) => (
          <tr key={albaran.id}>
            <td>{albaran.billNumber}</td>
            <td>{albaran.date.toISOString().split("T")[0]}</td>
            <td>{albaran.enterprise}</td>
            <td>{albaran.total} €</td>
            <td>
              <td>
                <ReadButton id={"albaran.id"} type={"albaranes"} />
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

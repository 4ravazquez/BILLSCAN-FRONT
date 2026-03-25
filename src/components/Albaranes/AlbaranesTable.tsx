import type { AlbaranesType } from "../../types/albaranesApiTypes";
import Table from "react-bootstrap/Table";
import { ReadButtonAlbaranes } from "./readButtonAlbaranes";

export const AlbaranesTable = ({
  albaranes,
}: {
  albaranes: AlbaranesType[];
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
            <td>{albaran.date}</td>
            <td>{albaran.enterprise}</td>
            <td>{albaran.total} €</td>
            <td>
              <td>
                <ReadButtonAlbaranes id={"albaran.id"} />
              </td>
              <td></td>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

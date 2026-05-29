import type { AlbaranesType } from "../../types/albaranesApiTypes";
import Table from "react-bootstrap/Table";
import { ReadButton } from "../products/ReadButton";
import { DeleteButtonAlbaran } from "./DeleteButtonAlbaran";

export const AlbaranesTable = ({
  albaranes,
}: {
  albaranes: AlbaranesType[];
}) => {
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
            Albaran
          </th>
          <th>Fecha</th>
          <th>Empresa</th>
          <th style={{ minWidth: "6rem" }}>Total</th>
          <th
            style={{
              borderTopRightRadius: "0.625rem",
              width: "6rem",
            }}
          >
            Actions
          </th>
        </tr>
      </thead>

      <tbody className="align-middle">
        {albaranes.map((albaran) => (
          <tr key={albaran.id}>
            <td>{albaran.bill_number}</td>
            <td>{new Date(albaran.date).toISOString().split("T")[0]}</td>
            <td>{albaran.empresa.name}</td>
            <td>{albaran.total} €</td>
            <td>
              <ReadButton id={albaran.id} type={"albaranes"} />
              <DeleteButtonAlbaran
                refresh={refresh}
                id={albaran.id}
                showText={false}
                minimalStyle={true}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

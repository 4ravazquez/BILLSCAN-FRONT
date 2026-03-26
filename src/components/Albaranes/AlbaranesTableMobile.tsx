import type { AlbaranesType } from "../../types/albaranesApiTypes";
import Table from "react-bootstrap/Table";
import { useNavigate } from "react-router-dom";

export const AlbaranesTableMobile = ({
  albaranes,
}: {
  albaranes: AlbaranesType[];
}) => {
  const navigate = useNavigate();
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
          <th
            style={{
              borderTopRightRadius: "0.625rem",
            }}
          >
            Total
          </th>
        </tr>
      </thead>

      <tbody className="align-middle">
        {albaranes.map((albaran) => (
          <tr
            key={albaran.id}
            onClick={() => navigate(`/albaranes/${albaran.id}`)}
            style={{ cursor: "pointer" }}
          >
            <td>{albaran.billNumber}</td>
            <td>{albaran.date.toISOString().split("T")[0]}</td>
            <td>{albaran.enterprise}</td>
            <td>{albaran.total} €</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

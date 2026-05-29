import Table from "react-bootstrap/Table";

export const AlbaranNewDetailTable = () => {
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
            Importe
          </th>
        </tr>
      </thead>
      <tbody className="align-middle"></tbody>
    </Table>
  );
};

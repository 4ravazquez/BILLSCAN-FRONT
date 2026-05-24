import { Button } from "react-bootstrap";
import { MdDeleteOutline } from "react-icons/md";

type Props = { onClick?: () => void };

export const DeleteButtonAlbaranLinea = ({ onClick }: Props) => {
  return (
    <Button
      variant="outline-danger"
      style={{ border: "none", boxShadow: "none" }}
      className="d-inline-block"
      onClick={onClick}
    >
      <MdDeleteOutline />
    </Button>
  );
};

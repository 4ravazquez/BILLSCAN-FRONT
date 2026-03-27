import Button from "react-bootstrap/Button";
import { MdDeleteOutline } from "react-icons/md";

export const DeleteButton = ({ showText = true, minimalStyle = false }) => {
  return (
    <Button
      variant="outline-danger"
      style={minimalStyle ? { border: "none", boxShadow: "none" } : {}}
      className="d-inline-block"
    >
      <MdDeleteOutline />
      {showText && <span className="ms-1">Delete</span>}
    </Button>
  );
};

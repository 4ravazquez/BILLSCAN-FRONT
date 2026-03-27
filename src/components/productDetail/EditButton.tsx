import { Button, type ButtonProps } from "react-bootstrap";
import { FiEdit2 } from "react-icons/fi";

type Props = ButtonProps;

export const EditButton = (props: Props) => {
  return (
    <Button variant="outline-secondary" size="sm" className="me-2" {...props}>
      <FiEdit2 /> Edit
    </Button>
  );
};

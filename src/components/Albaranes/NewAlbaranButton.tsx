import { Button, type ButtonProps } from "react-bootstrap";
import { FaPlus } from "react-icons/fa6";

type Props = ButtonProps;

export const NewAlbaranButton = (props: Props) => {
  return (
    <Button variant="dark" size="sm" className="me-2" {...props}>
      <FaPlus /> Nuevo Albaran
    </Button>
  );
};

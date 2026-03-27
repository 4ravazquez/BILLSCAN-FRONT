import { Button, type ButtonProps } from "react-bootstrap";
import { FaPlus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

type Props = ButtonProps;

export const NewAlbaranButton = (props: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/albaranes/create");
  };

  return (
    <Button
      variant="dark"
      size="sm"
      className="me-2"
      onClick={handleClick}
      {...props}
    >
      <FaPlus /> Nuevo Albaran
    </Button>
  );
};

import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

type Props = {
  id: string;
};

export const ReadButton = ({ id }: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products/${id}`);
  };
  return (
    <>
      <Button
        variant="outline-dark"
        style={{ border: "none", boxShadow: "none" }}
        onClick={handleClick}
        title="ver detalle"
      >
        <span className="material-symbols-outlined">visibility</span>
      </Button>
    </>
  );
};

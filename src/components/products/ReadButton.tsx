import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

type ResourceType = "products" | "albaranes";

export const ReadButton = ({
  id,
  type,
}: {
  id: string;
  type: ResourceType;
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/${type}/${id}`);
  };
  return (
    <>
      <Button
        variant="outline-dark"
        style={{ border: "none", boxShadow: "none" }}
        onClick={handleClick}
        title="ver detalle"
        className="d-inline-block"
      >
        <span className="material-symbols-outlined">visibility</span>
      </Button>
    </>
  );
};

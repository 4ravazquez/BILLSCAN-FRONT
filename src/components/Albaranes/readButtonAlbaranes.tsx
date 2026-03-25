import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

export const ReadButtonAlbaranes = ({ id }: { id: string }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/albaranes/${id}`);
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

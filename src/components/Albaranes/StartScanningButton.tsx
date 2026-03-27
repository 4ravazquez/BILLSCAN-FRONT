import { Button, type ButtonProps } from "react-bootstrap";
import { PiBarcodeBold } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

type Props = ButtonProps;

export const StartScanningButton = (props: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/barcode-scaner");
  };

  return (
    <Button
      variant="dark"
      size="sm"
      className="me-2"
      onClick={handleClick}
      {...props}
    >
      <PiBarcodeBold /> Start Scanning
    </Button>
  );
};

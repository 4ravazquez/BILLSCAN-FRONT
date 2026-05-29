import { Button, type ButtonProps } from "react-bootstrap";
import { IoIosSave } from "react-icons/io";

export const BotonGuardarAlbaran = ({ ...props }: ButtonProps) => {
  return (
    <Button variant="success" size="sm" {...props}>
      <IoIosSave /> Guardar Albaran
    </Button>
  );
};

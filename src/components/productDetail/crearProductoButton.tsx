import { Button, type ButtonProps } from "react-bootstrap";

export const CrearProductoButton = ({ ...props }: ButtonProps) => {
  return (
    <Button variant="success" size="sm" {...props}>
      {" "}
      Crear Producto
    </Button>
  );
};

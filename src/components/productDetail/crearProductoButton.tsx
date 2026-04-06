import Swal from "sweetalert2";
import { Button, type ButtonProps } from "react-bootstrap";

type Props = ButtonProps & {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export const CrearProductoButton = ({ onClick, ...props }: Props) => {
  const handleClick = async (e: any) => {
    if (onClick) {
      await onClick(e);
    }

    // 2. Muestra la alerta
    Swal.fire({
      title: "Éxito!",
      icon: "success",
      text: "Se ha creado el producto",
      showCloseButton: true,
    });
  };

  return (
    <Button variant="success" size="sm" onClick={handleClick} {...props}>
      {" "}
      Crear Producto
    </Button>
  );
};

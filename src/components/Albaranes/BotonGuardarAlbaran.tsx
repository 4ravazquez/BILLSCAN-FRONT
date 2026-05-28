import Swal from "sweetalert2";
import { Button, type ButtonProps } from "react-bootstrap";
import { IoIosSave } from "react-icons/io";

/* type Props = ButtonProps & {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}; */

/* export const BotonGuardarAlbaran = ({ onClick, ...props }: Props) => {
  const handleClick = async (e: any) => {
    // 1. Ejecuta el onClick del padre (cambia isEditing)
    if (onClick) {
      await onClick(e);
    }

    // 2. Muestra la alerta
    Swal.fire({
      title: "Éxito!",
      icon: "success",
      text: "Tus cambios han sido guardados",
      showCloseButton: true,
    });
  };

  return (
    <Button variant="success" size="sm" onClick={handleClick} {...props}>
      <IoIosSave /> Guardar Albaran
    </Button>
  );
}; */

export const BotonGuardarAlbaran = ({ ...props }: ButtonProps) => {
  return (
    <Button variant="success" size="sm" {...props}>
      <IoIosSave /> Guardar Albaran
    </Button>
  );
};

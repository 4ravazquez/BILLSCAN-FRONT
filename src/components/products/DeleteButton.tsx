import Swal from "sweetalert2";
import { Button, type ButtonProps } from "react-bootstrap";
import { MdDeleteOutline } from "react-icons/md";

type Props = ButtonProps & {
  showText: boolean;
  minimalStyle: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export const DeleteButton = ({
  showText = true,
  minimalStyle = false,
  onClick,
}: Props) => {
  const handleClick = async (e: any) => {
    // 1. Ejecuta el onClick del padre (cambia isEditing)
    if (onClick) {
      await onClick(e);
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger",
      },
      buttonsStyling: false,
    });
    swalWithBootstrapButtons
      .fire({
        title: "Estás seguro?",
        text: "¡No podrás deshacer este cambio!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Eliminar",
        cancelButtonText: "Cancelar",
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed)
          swalWithBootstrapButtons.fire({
            title: "Eliminado!",
            text: "Este item ha sido eliminado",
            icon: "success",
          });
        else if (result.dismiss === Swal.DismissReason.cancel)
          swalWithBootstrapButtons.fire({
            title: "Cancelado",
            text: "Tus archivos están seguros :)",
            icon: "error",
          });
      });
  };
  return (
    <Button
      variant="outline-danger"
      style={
        minimalStyle
          ? { border: "none", boxShadow: "none" }
          : { fontSize: "14px", borderRadius: "4px", padding: "4px 8px" }
      }
      className="d-inline-block"
      onClick={handleClick}
    >
      <MdDeleteOutline />
      {showText && <span className="ms-1">Delete</span>}
    </Button>
  );
};

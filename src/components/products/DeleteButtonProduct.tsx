import Swal from "sweetalert2";
import { Button, type ButtonProps } from "react-bootstrap";
import { MdDeleteOutline } from "react-icons/md";
import { Product } from "../../api/apiProductos";

type Props = ButtonProps & {
  id: string;
  showText: boolean;
  minimalStyle: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  refresh?: () => void;
};

export const DeleteButtonProduct = ({
  id,
  showText = true,
  minimalStyle = false,
  onClick,
  refresh,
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
    const result = await swalWithBootstrapButtons.fire({
      title: "Estás seguro?",
      text: "¡No podrás deshacer este cambio!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    /*  .then((result) => { */
    if (result.isConfirmed) {
      const productApi = new Product();
      await productApi.deleteProduct(id);
      await swalWithBootstrapButtons.fire({
        title: "Eliminado!",
        text: "Este item ha sido eliminado",
        icon: "success",
      });
      if (refresh) refresh();
    } else if (result.dismiss === Swal.DismissReason.cancel)
      await swalWithBootstrapButtons.fire({
        title: "Cancelado",
        text: "Tus archivos están seguros :)",
        icon: "error",
      });
    /*      }); */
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

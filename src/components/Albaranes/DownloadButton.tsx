import { Button, type ButtonProps } from "react-bootstrap";
import { HiOutlineDownload } from "react-icons/hi";

type Props = ButtonProps;

export const DownloadButton = (props: Props) => {
  return (
    <Button variant="outline-dark" size="sm" className="me-2" {...props}>
      <HiOutlineDownload />
    </Button>
  );
};

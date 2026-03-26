import { Button, type ButtonProps } from "react-bootstrap";

type Props = ButtonProps;

export const SaveButton = (props: Props) => {
  return (
    <Button variant="success" size="sm" className="me-2" {...props}>
      Save
    </Button>
  );
};

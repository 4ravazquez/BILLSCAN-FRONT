import { Button, type ButtonProps } from "react-bootstrap";

export const SaveButton = ({ ...props }: ButtonProps) => {
  return (
    <Button variant="success" size="sm" {...props}>
      Save
    </Button>
  );
};

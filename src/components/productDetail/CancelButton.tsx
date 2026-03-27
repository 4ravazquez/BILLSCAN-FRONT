import { Button, type ButtonProps } from "react-bootstrap";

type Props = ButtonProps;

export const CancelButton = (props: Props) => {
  return (
    <Button variant="secondary" size="sm" {...props}>
      Cancel
    </Button>
  );
};

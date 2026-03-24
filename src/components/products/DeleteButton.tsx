import Button from "react-bootstrap/Button";

export const DeleteButton = () => {
  return (
    <>
      <Button
        variant="outline-dark"
        style={{ border: "none", boxShadow: "none" }}
        className="d-inline-block"
      >
        <span className="material-symbols-outlined" style={{ color: "red" }}>
          Delete
        </span>
      </Button>
    </>
  );
};

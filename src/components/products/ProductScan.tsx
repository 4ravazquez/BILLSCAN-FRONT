import BarcodeScanner from "react-qr-barcode-scanner";

export const ProductScan = ({ onScan }) => {
  return (
    <>
      <BarcodeScanner
        facingMode="environment"
        onUpdate={(err, result) => {
          if (result) {
            onScan(result.text);
          }
        }}
      />
    </>
  );
};

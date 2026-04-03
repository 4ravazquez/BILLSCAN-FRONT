import BarcodeScanner from "react-qr-barcode-scanner";

export const BarScan = ({ onScan }) => {
  return (
    <>
      <BarcodeScanner
        width={500}
        height={500}
        facingMode="environment"
        onUpdate={(err, result) => {
          console.log(result);
          if (result) {
            onScan(result.text);
          }
        }}
      />
    </>
  );
};

import BarcodeScanner from "react-qr-barcode-scanner";

export const BarScan = (agregarProducto) => {
  return (
    <>
      <BarcodeScanner
        width={500}
        height={500}
        onUpdate={(err, result) => {
          console.log(result);
          if (result) {
            agregarProducto(result);
          }
        }}
      />
    </>
  );
};

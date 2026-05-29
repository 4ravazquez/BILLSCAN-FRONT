export type LineaAlbaranType = {
  id: string;
  quantity: number;
  importe: number;
  producto: {
    id: string;
    name: string;
    price: number;
    barcode: string;
  };
};

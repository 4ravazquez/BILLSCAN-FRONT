export interface AlbaranesType {
  id: string;
  bill_number: string;
  date: Date;
  empresa: {
    id: string;
    name: string;
  };
  total: number;
}

export interface ITransactionTypes {
  data: ITransactionTypesItem[];
}

export interface ITransactionTypesItem {
  id: number;
  key: string;
  value: string;
}

// ----

export interface ITransactionTypesProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  register?: any;
  [key: string]: any;
}

export interface IAGetDepositStatusData {
  id: number;
  value: string;
}

export interface IOptions {
  label: string;
  value: string;
}

export interface IAGetDepositStatusProp {
  value?: string;
  onChange?: (value: string) => void;
}

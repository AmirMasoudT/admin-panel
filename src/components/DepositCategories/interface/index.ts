export interface IDepositCategoriesData {
  id: number;
  name: string;
  link: string;
}

export interface IOptions {
  label: string;
  value: string;
}

export interface IDepositCategoriesProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  register?: any;
  [key: string]: any;
}

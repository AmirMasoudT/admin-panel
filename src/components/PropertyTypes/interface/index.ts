export interface IPropertyTypesData {
  id: number;
  key: string;
  value: string;
}

export interface IOptions {
  label: string;
  value: string;
}

export interface IPropertyTypesProp {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  register?: any;
  [key: string]: any;
}

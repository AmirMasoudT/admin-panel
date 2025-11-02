export interface IRolesData {
  id: number;
  key: string;
  value: string;
}

export interface IOptions {
  label: string;
  value: string | number;
}

export interface IRolesProp {
  value?: string;
  onChange?: (value: string) => void;
}

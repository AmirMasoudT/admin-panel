export interface IRolesData {
  id: number;
  name: string;
}

export interface IOptions {
  label: string;
  value: string;
}

export interface IRolesProp {
  value?: string;
  onChange?: (value: string) => void;
}

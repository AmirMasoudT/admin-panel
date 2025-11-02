export interface IAgencyTypes {
  data: IAgencyTypeItems[];
}

export interface IAgencyTypeItems {
  id: number;
  key: string;
  value: string;
}

// ----

export interface IAgencyTypesProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  register?: any;
  [key: string]: any;
}

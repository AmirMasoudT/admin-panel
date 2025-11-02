export interface IAgencyNameList {
  data: IAgencyNameListItem[];
}

export interface IAgencyNameListItem {
  id: number;
  name: string;
}

// ----

export interface IAgencyNameListProps {
  agencyType?: string | number;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  register?: any;
  [key: string]: any;
}

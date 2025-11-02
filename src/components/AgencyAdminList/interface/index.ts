export interface IAgencyAdminListData {
  id: number;
  value: string;
}

export interface IOptions {
  label: string;
  value: string;
}

export interface IAgencyAdminListProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  register?: any;
  [key: string]: any;
}

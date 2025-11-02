import { Dispatch } from "react";
import { IPagination } from "../../reportAgencies/interface";

export interface IIndependentAgentList {
  data: IIndependentAgentListData;
}

export interface IIndependentAgentListData {
  items: IIndependentAgentListDataItem[];
  pagination: IPagination;
}

export interface IIndependentAgentListDataItem {
  id: number;
  fullName: string;
  phoneNumber: string;
  location?: string;
  disabled: boolean;
  registeredDate: string;
  walletBalance: string;
}

// ----

export interface IGetIndependentAgentListProps {
  setData: Dispatch<IIndependentAgentList>;
  setLoading: Dispatch<boolean>;
  FullName?: string;
  PhoneNumber?: string;
  StateId?: string;
  CityId?: string;
  RegionId?: string;
  Disabled?: boolean;
  FromDate?: string;
  ToDate?: string;
  pageIndex?: number;
  pageSize?: number;
}

// ----

export interface IGetIndependentAgentListFormData {
  FullName?: string;
  PhoneNumber?: string;
  StateId?: string;
  CityId?: string;
  RegionId?: string;
  Disabled?: any;
  FromDate?: string;
  ToDate?: string;
}

// ----

export interface IGetIndependentAgentListFillters {
  city: {
    label: string;
    value: string;
    key: string;
  };
  fromDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  name: string;
  phone: string;
  province: {
    label: string;
    value: string;
    key: string;
  };
  region: {
    label: string;
    value: string;
    key: string;
  };
  status: string;
  toDate: {
    $D: number;
    $M: number;
    $y: number;
  };
}

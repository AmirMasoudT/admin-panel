import { Dispatch } from "react";
import { IPagination } from "../../depositReportList/interface";

export interface IBlackListDeposits {
  data: IBlackListDepositsData;
}

export interface IBlackListDepositsData {
  items: IBlackListDepositsItem[];
  pagination: IPagination;
}

export interface IBlackListDepositsItem {
  id: number;
  code: number;
  fullName: string;
  phonenumber: string;
  createdDate: string;
  category: string;
  property: string;
  location: string;
  status: string;
  imageCount: number;
  renewed: boolean;
  showCased: boolean;
}

// ----

export interface IGetBlackListDepositsProps {
  setData: Dispatch<IBlackListDeposits>;
  setLoading: Dispatch<boolean>;
  code?: string;
  name?: string;
  propertyTypeId?: number | string;
  categoryTypeId?: number | string;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
  cityId?: number | string;
  stateId?: number | string;
  regionId?: string | number;
  PageIndex?: number;
  PageSize?: number;
}

// ----

export interface IBlackListDepositsFormData {
  code?: string;
  name?: string;
  propertyTypeId?: number | string;
  categoryTypeId?: number | string;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
  cityId?: number | string;
  stateId?: number | string;
  regionId?: string | number;
  PageIndex?: number;
  PageSize?: number;
}

// ----

export interface IBlackListDepositsFillter {
  agentName: string;
  city: any;
  dealKind: string | number;
  depositCode: string;
  depositKind: string | number;
  fromDate: any;
  province: any;
  region: any;
  toDate: any;
}

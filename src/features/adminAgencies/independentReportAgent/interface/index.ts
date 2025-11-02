import { Dispatch } from "react";
import { IPagination } from "../../reportAgencies/interface";

export interface IGetIndependentReportAgentProps {
  setData: Dispatch<IIndependentReportAgent>;
  setLoading: Dispatch<boolean>;
  depositCode?: string;
  userId?: string;
  statusId?: string;
  consultantName?: string;
  createdTimeFrom?: any;
  createdTimeTo?: any;
  pageSize?: number;
  pageIndex?: number;
}

// ----

export interface IIndependentReportAgent {
  data: IIndependentReportAgentData;
}

export interface IIndependentReportAgentData {
  items: IIndependentReportAgentItems;
}

export interface IIndependentReportAgentItems {
  items: IIndependentReportAgentItem[];
  pagination: IPagination;
}

export interface IIndependentReportAgentItem {
  deppsitId: number;
  deppsitCode: number;
  userId: number;
  userName: string;
  userFulName: string;
  location: string;
  imagesCount: number;
  depositCreateTime: string;
  status: string;
}

// ----

export interface IIndependentReportAgentFormData {
  depositCode?: string;
  userId?: string;
  statusId?: string;
  consultantName?: string;
  createdTimeFrom?: any;
  createdTimeTo?: any;
}

// ----

export interface IIndependentReportAgentFillters {
  fromDate: any;
  propertyCode: string;
  status: number;
  toDate: any;
  userName: string;
}

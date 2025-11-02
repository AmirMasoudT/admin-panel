import { Dispatch } from "react";
import { IPagination } from "../../reportAgencies/interface";

export interface IIndependentReportProperty {
  data: IIndependentReportPropertyData;
}

export interface IIndependentReportPropertyData {
  items: IIndependentReportPropertyItems;
  report: IIndependentReportPropertyReports;
}

export interface IIndependentReportPropertyItems {
  items: IIndependentReportPropertyItem[];
  pagination: IPagination;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface IIndependentReportPropertyItem {
  id: number;
  name: string;
  nickName: string;
  phoneNumber: string;
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  deletedDepositsCount: number;
  extendedDepositsCount: number;
}

export interface IIndependentReportPropertyReports {
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  deletedDepositsCount: number;
  extendedDepositsCount: number;
}

// ----

export interface IGetIndependentReportPropertyProps {
  setData: Dispatch<IIndependentReportProperty>;
  setLoading: Dispatch<boolean>;
  consultantName?: string;
  consultantNickName?: string;
  createdTimeFrom?: any;
  createdTimeTo?: any;
  pageIndex?: number;
  pageSize?: number;
}

// ----

export interface IIndependentReportPropertyFormData {
  consultantName?: string;
  consultantNickName?: string;
  createdTimeFrom?: any;
  createdTimeTo?: any;
}

// ----

export interface IIndependentReportPropertyFillters {
  fromDate: any;
  name: string;
  nickName: string;
  toDate: any;
}

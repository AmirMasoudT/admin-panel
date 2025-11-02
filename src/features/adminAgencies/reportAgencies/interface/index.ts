import { Dispatch } from "react";

export interface IAgenciesReportResponse {
  data: IAgenciesReportResponseData;
  isSuccess: boolean;
  statusCode: number;
  message: string;
  requestId: string;
}

export interface IAgenciesReportResponseData {
  items: IAgenciesReportResponseItems;
  report: IAgenciesReportData;
}

export interface IAgenciesReportResponseItems {
  items: IAgenciesReportResponseDataItem[];
  pagination: IPagination;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface IAgenciesReportResponseDataItem {
  id: number;
  name: string;
  managerName: string;
  createdTime: string;
  usersCount: number;
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  deletedDepositsCount: number;
  extendedDepositsCount: number;
  wallet: string;
}

export interface IPagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

export interface IAgenciesReportData {
  usersCount: number;
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  deletedDepositsCount: number;
  extendedDepositsCount: number;
}
// ------------

export interface IGetAgenciesReportProps {
  setData: Dispatch<IAgenciesReportResponse>;
  setLoding: Dispatch<boolean>;
  setReport: Dispatch<IAgenciesReportData>;
  stateId?: string;
  cityId?: string;
  regionId?: string;
  createdTimeFrom?: string;
  createdTimeTo?: string;
  pageIndex?: number;
  pageSize?: number;
}

// ------------

export interface IAgenciesReportFormData {
  stateId?: string;
  cityId?: string;
  regionId?: string;
  createdTimeFrom?: string;
  createdTimeTo?: string;
  agencyType?: string | number;
  adminId?: string | number;
}

export interface IAgenciesReportFormValues {
  province?: { label: string; value: string; key: string };
  city?: { label: string; value: string; key: string };
  region?: { label: string; value: string; key: string };
  agencyType?: string;
  fromDate?: {
    $D: number;
    $M: number;
    $y: number;
  };
  toDate?: {
    $D: number;
    $M: number;
    $y: number;
  };
  adminName?: string;
}

// ------------

export interface IAgenciesReportDataType {
  key: number;
  id: number;
  name: string;
  createdTime: string;
  managerName: string;
  usersCount: number;
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  extendedDepositsCount: number;
  deletedDepositsCount: number;
  wallet: string;
}

export interface IAgenciesReportSummaryProps {
  summary: IAgenciesReportData | undefined;
  count: number;
}

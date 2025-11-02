import { Dispatch } from "react";

export interface IAgencyPropertyReportResponse {
  data: IAgencyPropertyReportData;
  isSuccess: boolean;
  statusCode: number;
  message: string;
  requestId: string;
}

export interface IAgencyPropertyReportData {
  items: IAgencyPropertyReportDataItems;
  report: IAgencyPropertyReportReportData;
}

export interface IAgencyPropertyReportDataItems {
  items: IAgencyPropertyReportItems[];
  pagination: IPagination;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface IAgencyPropertyReportItems {
  id: number;
  name: string;
  nickName?: string;
  phoneNumber: string;
  roleId?: number;
  roleName?: string;
  agencyId: number;
  agencyName: string;
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  deletedDepositsCount: number;
  extendedDepositsCount: number;
}

export interface IPagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

export interface IAgencyPropertyReportReportData {
  approvedDepositsCount: number;
  archivedDepositsCount: number;
  awaitingAcceptDepositsCount: number;
  deletedDepositsCount: number;
  extendedDepositsCount: number;
}
// -----------------

export interface IAgencyPropertyReportFormData {
  agencyId?: string;
  agencyTypeId?: string;
  adminId?: string;
  consultantName?: string;
  consultantNickName?: string;
  createdTimeFrom?: string;
  createdTimeTo?: string;
}

export interface IGetAgencyPropertyReportProps
  extends IAgencyPropertyReportFormData {
  setData: Dispatch<IAgencyPropertyReportResponse>;
  setLoding: Dispatch<boolean>;
  pageIndex?: number;
  pageSize?: number;
}

export interface IAgencyPropertyReportFormValues {
  agencyType?: string;
  agencyName?: string;
  consultantName?: string;
  nickname?: string;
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

export interface IAgencyropertyReportSummaryProps {
  summary: IAgencyPropertyReportReportData | undefined;
  count: number;
}

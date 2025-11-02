import {
  IPagination,
  IResponse,
} from "@/features/adminDeposit/depositReportList/interface";
import { Dispatch } from "react";
import { IResponseData, IAgenciesListItem } from "../../agenciesList/interface";
import { Response } from "redaxios";

export interface IAgencyConsultantDepositReportFormData {
  agencyId?: number;
  agencyTypeId?: string;
  adminId?: string;
  depositCode?: string;
  userId?: string;
  statusId?: string;
  consultantName?: string;
  createdTimeFrom?: any;
  createdTimeTo?: any;
}

// ----

export interface IAgencyConsultantDepositReportFilters {
  adminName: string;
  agencyName: number;
  agencyType: string;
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
  propertyCode: string;
  status: string;
  userName: string;
}

// ----

export interface IAgenciesConsultantDepositReport {
  data: IAgenciesConsultantDepositReportRoot;
}

export interface IAgenciesConsultantDepositReportRoot {
  items: IAgenciesConsultantDepositReportItems;
}

export interface IAgenciesConsultantDepositReportItems {
  items: IAgenciesConsultantDepositReportItem[];
  pagination: IPagination;
}

export interface IAgenciesConsultantDepositReportItem {
  deppsitId: number;
  deppsitCode: number;
  userId: number;
  userName: string;
  userFulName: string;
  imagesCount: number;
  depositCreateTime: string;
  status: string;
}

export interface Pagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

// ----

export interface IGetAgencyConsultantDepositReportProps
  extends IAgencyConsultantDepositReportFormData {
  setData: Dispatch<Response<IAgenciesConsultantDepositReport>>;
  setLoading: Dispatch<boolean>;
  pageSize: number;
  pageIndex: number;
}

// ----

export interface IAgencyConsultantDepositReportDataType {
  userFulName: string;
  deppsitCode: number;
  status: string;
  imagesCount: number;
  depositCreateTime: string;
}

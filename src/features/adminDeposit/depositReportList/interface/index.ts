import { Dispatch } from "react";

export interface IPagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

export interface IResponseData<T> {
  items: T[];
  pagination: IPagination;
}

export interface IResponse<T> {
  data: IResponseData<T>;
}

export interface IDepositReportParams {
  code?: string;
  name?: string;
  propertyTypeId?: string;
  categoryTypeId?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  PageIndex?: number;
  PageSize?: number;
}

export interface IGetDepositReportProps extends IDepositReportParams {
  setData: Dispatch<any[]>;
  setLoading: Dispatch<boolean>;
  setDepositPagination: Dispatch<IPagination>;
}

export interface IDepositReport {
  id: number;
  code: number;
  fullName: string;
  createdDate: string;
  category: string;
  property: string;
  statusType: number;
  status: string;
  details: Detail[];
}

export interface Detail {
  adminName: string;
  createdDate: string;
  statusType: number;
  status: string;
}

export interface IDepositReportFormValue {
  depositCategory: string;
  propertyType: string;
  propertyCode: string;
  userName: string;
  status: string;
  fromDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  toDate: {
    $D: number;
    $M: number;
    $y: number;
  };
}

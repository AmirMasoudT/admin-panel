import { Dispatch } from "react";

export interface IPlacesData {
  key: string;
  label: string;
  value: string;
  lat: string;
  long: string;
}

export interface IAgenciesListParams {
  licenseNumber?: string;
  name?: string;
  phone?: string;
  stateId?: string;
  cityId?: string;
  regionId?: string;
  disabled?: boolean;
  managerPhoneNumber?: string;
  isWaited?: boolean;
  createdTimeFrom?: string;
  createdTimeTo?: string;
  expirationTimeTo?: string;
  expirationTimeFrom?: string;
  isFaviourit?: boolean;
}

export interface IGetAgenciesListProps extends IAgenciesListParams {
  setData: Dispatch<any[]>;
  setLoading?: Dispatch<boolean>;
  setAgenciesListResponse: Dispatch<
    IResponse<IResponseData<IAgenciesListItem>>
  >;
  PageIndex?: number;
  PageSize?: number;
}

export interface IAgenicesListFormValues {
  agencyLicenseNumber: string;
  agencyName: string;
  agencyPhone: string;
  provinceSetting: {
    label: string;
    value: string;
    key: string;
  };
  citySetting: {
    label: string;
    value: string;
    key: string;
  };
  regionSetting: {
    label: string;
    value: string;
    key: string;
  };
  agencyStatus: string;
  membershipFromDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  membershipToDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  managerPhone: string;
  adminName: string;
  selectedDeposits: boolean;
  deactivityFromDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  deactivityToDate: {
    $D: number;
    $M: number;
    $y: number;
  };
}

// interface for : agencies list response
// use for all response with this structure
export interface IResponse<T> {
  data: IResponseData<T>;
}

export interface IResponseData<T> {
  items: T[];
  pagination: IResponsePagination;
}

export interface IResponseTwo<T> {
  data: T;
}

export interface IAgenciesListItem {
  id: number;
  licenseNumber: string;
  name: string;
  phone: string;
  city: string;
  managerName: string;
  managerPhoneNumber: string;
  createdTime: string;
  disabled: any;
  adminName: string;
  status: IAgencyItemStatus;
}

export interface IAgencyItemStatus {
  disabled: boolean;
  isFavorite: boolean;
  freeFileRegistration: boolean;
}

// use for all pagination's
export interface IResponsePagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

// use for all image response
export interface IResponseCover {
  url: string;
  alt?: string;
}

// interface for : table columns

export interface IAgencyListTableData {
  id: number;
  licenseNumber: string;
  name: string;
  managerName: string;
  phone: string;
  managerPhoneNumber: string;
  city: string;
  createdTime: string;
  adminName: string;
  status: IAgencyItemStatus;
}

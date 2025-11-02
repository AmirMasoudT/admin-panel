import { Dispatch } from "react";

export interface IResponsePagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

export interface IResponseData<T> {
  items: T[];
  pagination: IResponsePagination;
}

export interface IResponse<T> {
  data: IResponseData<T>;
}

export interface IDepositListParams {
  name?: string;
  code?: number;
  family?: string;
  propertyTypeId?: string;
  categoryTypeId?: string;
  status?: string;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
  cityId?: string;
  stateId?: string;
  regionId?: string;
  renew?: boolean;
  iswaited?: boolean;
  role?: string;
}

export interface IGetDepositListProps extends IDepositListParams {
  setData: Dispatch<any[]>;
  setLoading: Dispatch<boolean>;
  setDepositListResponse: Dispatch<IResponse<IResponseData<IDepositListItem>>>;
  PageIndex?: number;
  PageSize?: number;
}

export interface IDepositListItem {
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

export interface IPutDepositData {
  title: string;
  mainStreet: string;
  cityId: number;
  regionId: number;
  images: number[];
  description: string;
  fieldValues: ICustomFields[];
  price: IPrice;
}

export interface ICustomFields {
  id: number;
  value: string;
  optionId: number;
}

export interface IPrice {
  price: number;
  rentalPrice: number;
}
export interface IDepositListFormValues {
  depositCategory: string;
  propertyType: string;
  propertyCode: string;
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
  agentName: string;
  agentFamily: string;
  agentPhone: string;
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
  status: string;
  userType: string;
  checkBoxes: {
    extendedDeposits: boolean;
    uncheckedDeposits: boolean;
  };
}

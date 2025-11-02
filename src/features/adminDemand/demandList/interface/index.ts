import { Dispatch } from "react";

export interface IPlacesData {
  key: string;
  label: string;
  value: string;
  lat: string;
  long: string;
}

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

export interface IDemandListParams {
  id?: string;
  userId?: number;
  category?: string;
  property?: string;
  fromDate?: string;
  toDate?: string;
  cityId?: string;
  statuseType?: string;
  name?: string;
  phoneNumber?: string;
}

// interface for : getDemandListProps
export interface IGetDemandListProps extends IDemandListParams {
  setData: Dispatch<any[]>;
  setLoading: Dispatch<boolean>;
  setDemandListResponse: Dispatch<IResponse<IResponseData<IDemandListItem>>>;
  PageIndex?: number;
  PageSize?: number;
}

export interface IDemandListItem {
  id: number;
  title: string;
  description: string;
  requester: string;
  phoneNumber: string;
  price: IPrice;
  createdDate: string;
  modifiedDate: string;
  property: string;
  category: string;
  meter: number;
  regions: string[];
  disabled: boolean;
  isDeleted: boolean;
}

export interface IPrice {
  price: number;
  pricePerMeter: any;
  rentalPrice: number;
}
// interface for : putDemandList

export interface IPutDemandListData {
  id: number;
  cityId: number;
  depositCategoryId: number;
  propertyTypeId: number;
  status: number;
  meter: number;
  description: string;
  price: number;
  rentalPrice: number;
  pricePerMeter: number;
}

export interface IDemandListFormValues {
  depositCategory: string;
  propertyType: string;
  status: string;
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
  bannerUserName: string;
  bannerUserPhone: string;
  demandCode: string;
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

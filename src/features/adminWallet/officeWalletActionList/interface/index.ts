import { IResponseData } from "@/features/adminAgencies/agenciesList/interface";
import { Dispatch } from "react";

export interface IOfficeWalletActionList {
  id: number;
  agencyName: string;
  phonenumber: string;
  createdDate: string;
  hour: string;
  changeStatuseType: number;
  changeStatuse: string;
  amount: string;
  transactionTypeId: number;
  transactionType: string;
}

// ------------

export interface IGetOfficeWalletActionListProps {
  setData: Dispatch<IResponseData<IOfficeWalletActionList>>;
  setLoading: Dispatch<boolean>;
  family?: string;
  changeStatuseType?: number;
  transactionType?: number;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
  PageIndex?: number;
  PageSize?: number;
}

// ------------

export interface IOfficeWalletActionDataType {
  agencyName: "آژانس دلتا 4 در 4";
  phonenumber: "09395660735";
  transactionType: "کیف پول";
  amount: "10,000 تومان";
  changeStatuse: "افزایش";
  createdDate: "2024-12-17";
  hour: "08:21";
}

// ------------

export interface IOfficeWalletActionListFormData {
  family?: string;
  changeStatuseType?: number;
  transactionType?: number;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
}

// -----------

export interface IOfficeWalletActionListFillters {
  fromDate: any;
  name: string;
  family: string;
  phoneNumber: string;
  status: number | string;
  toDate: any;
  transactionType: number | string;
  agencyType: number | string;
}

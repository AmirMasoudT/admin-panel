import { IResponseData } from "@/features/adminAgencies/agenciesList/interface";
import { Dispatch } from "react";

export interface IConsultantWalletAction {
  id: number;
  fullName: string;
  phonenumber: string;
  createdDate: string;
  hour: string;
  changeStatuseType: number;
  changeStatuse: string;
  transactionTypeId: number;
  transactionType: string;
  amount: string;
}
// -----------

export interface IGetConsultantWalletActionsProps {
  setData: Dispatch<IResponseData<IConsultantWalletAction>>;
  setLoading: Dispatch<boolean>;
  family?: string;
  changeStatuseType?: number;
  transactionType?: string;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
  role?: number;
  PageIndex?: number;
  PageSize?: number;
}

// -----------

export interface IConsultantWalletActionTableDataType {
  key: string;
  fullName: "حاج احسان خیام";
  phonenumber: "09198612725";
  transactionType: "کیف پول";
  amount: "1,000 تومان";
  changeStatuse: "افزایش";
  createdDate: "2024-12-18";
  hour: "03:16";
}

// -----------

export interface IConsultantWalletActionFormData {
  family?: string;
  changeStatuseType?: number;
  transactionType?: string;
  phonenumber?: string;
  fromDate?: string;
  toDate?: string;
  role?: number;
}

// -----------

export interface IConsultantWalletActionsFillter {
  fromDate: any;
  name: string;
  family: string;
  phoneNumber: string;
  status: number | string;
  toDate: any;
  transactionType: number | string;
  userType: number | string;
}

import { Dispatch } from "react";

export interface IWalletInfo {
  data: IWalletInfoData;
}

export interface IWalletInfoData {
  result: IWalletInfoResult;
}

export interface IWalletInfoResult {
  userId: number;
  useName: string;
  balanceDisplay: string;
  balance: number;
}

// ----

export interface IGetWalletInfoProps {
  setData: Dispatch<any>;
  setLoading: Dispatch<boolean>;
  userName: number | string;
  walletType: number;
}

// ----

export interface IWalletInfoValues {
  username: string;
}

// ----

export interface IWalletChargeParams {
  setLoading: Dispatch<boolean>;
  setErrorsList: Dispatch<string[]>;
  setReload?: Dispatch<boolean>;
  userId?: number | string;
  isForAgency?: boolean;
  amount?: string | number;
  isGift?: boolean;
  decrease?: boolean;
  describtion?: string;
  createdBy?: string | number;
}

// ----

export interface IWalletChargeValues {
  moneyAmount: string;
  transactionTitle: string;
  transaction: boolean;
}

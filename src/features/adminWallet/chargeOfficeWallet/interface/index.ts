export interface IAgencyWalletInfo {
  data: IAgencyWalletInfoData;
}

export interface IAgencyWalletInfoData {
  result: IAgencyWalletInfoResult;
}

export interface IAgencyWalletInfoResult {
  agencyId: number;
  agencyName: string;
  userId: number;
  useName: string;
  balanceDisplay: string;
  balance: number;
}

// ----
export interface IWalletAgencyChargeValues {
  moneyAmount: string;
  transactionTitle: string;
  transaction: boolean;
  isGift: boolean;
}

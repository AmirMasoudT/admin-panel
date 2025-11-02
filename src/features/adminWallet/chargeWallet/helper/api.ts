import FetchApi from "@/utils/FetchApi";
import { IWalletInfo } from "../interface";
import { Response } from "redaxios";
import { IResponse } from "@/features/adminAgencies/agenciesList/interface";
import { IAgencyWalletInfo } from "../../chargeOfficeWallet/interface";

export async function AGetWalletInfo(
  userName: number | string,
  walletType: number
): Promise<Response<IWalletInfo | IAgencyWalletInfo>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/wallets?UserName=${userName}&WalletType=${walletType}`
  );
}

export async function APostWalletCharge(queryParams: string) {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/wallets${queryParams}`
  );
}

import { IResponse } from "@/features/adminAgencies/agenciesList/interface";
import FetchApi from "@/utils/FetchApi";
import { IConsultantWalletAction } from "../interface";
import { Response } from "redaxios";

export async function AGetConsultantWalletActions(
  queryParams: string
): Promise<Response<IResponse<IConsultantWalletAction>>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/wallets/consultant-report${queryParams}`
  );
}

import { IResponse } from "@/features/adminAgencies/agenciesList/interface";
import { Response } from "redaxios";
import { IOfficeWalletActionList } from "../interface";
import FetchApi from "@/utils/FetchApi";

export async function AGetOfficeWalletActionList(
  queryParams: string
): Promise<Response<IResponse<IOfficeWalletActionList>>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/wallets/agency-report${queryParams}`
  );
}

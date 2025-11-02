import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IDepositReport, IResponse, IResponseData } from "../interface";

export async function AGetDepositReportList(
  queryParams: string
): Promise<Response<IResponse<IResponseData<IDepositReport>>>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits/report${queryParams}`
  );
}

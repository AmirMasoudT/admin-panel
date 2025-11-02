import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IAgenciesReportResponse } from "../interface";

export async function AGetAgenciesReport(
  query: string
): Promise<Response<IAgenciesReportResponse>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies/agency-report${query}`
  );
}

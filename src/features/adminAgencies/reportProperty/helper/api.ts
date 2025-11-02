import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IAgencyPropertyReportResponse } from "../interface";

export async function AGetAgencyConsultanatReport(
  query: string
): Promise<Response<IAgencyPropertyReportResponse>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies/agency-consultanat-report${query}`
  );
}

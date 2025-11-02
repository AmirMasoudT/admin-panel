import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IIndependentReportProperty } from "../interface";

export async function AGetIndependentReportProperty(
  queryParams: string
): Promise<Response<IIndependentReportProperty>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent/independent-realAgents-report${queryParams}`
  );
}

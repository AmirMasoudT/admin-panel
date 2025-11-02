import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IIndependentReportAgent } from "../interface";

export async function AGetIndependentReportAgent(
  queryParams: string
): Promise<Response<IIndependentReportAgent>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent/independent-realAgents-deposit_report${queryParams}`
  );
}

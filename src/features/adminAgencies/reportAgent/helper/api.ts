import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IResponse } from "../../agenciesList/interface";
import { IAgenciesConsultantDepositReport } from "../interface";

export async function AGetAgencyConsultantDepositReport(
  query: string
): Promise<Response<IAgenciesConsultantDepositReport>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies/agency-consultanat-deposit_report${query}`
  );
}

import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IIndependentAgentList } from "../interface";

export async function AGetIndependentAgentList(
  queryParams: string
): Promise<Response<IIndependentAgentList>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent${queryParams}`
  );
}

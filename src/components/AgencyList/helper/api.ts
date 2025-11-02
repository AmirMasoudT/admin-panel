import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IAgencyNameList } from "../interface";

export async function AGetAgencyNameList(
  queryParams: string
): Promise<Response<IAgencyNameList>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies/list${queryParams}`
  );
}
